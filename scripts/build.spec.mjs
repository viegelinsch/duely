import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {setTimeout as delay} from 'node:timers/promises';
import test from 'node:test';

// Run inside Docker: node --test scripts/build.spec.mjs. No dependency install.
// Only esbuild/Angular operations are injected; orchestration and OS signals are real.
const sourceRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const esbuildFixture = `
import {appendFileSync, existsSync, mkdirSync, writeFileSync} from 'node:fs';
import path from 'node:path';
import {setTimeout as delay} from 'node:timers/promises';
const cfg = JSON.parse(process.env.KL22_FAULT);
const events = process.env.KL22_EVENTS;
let id = 0;
const event = (type, detail = {}) => appendFileSync(events, JSON.stringify({type, ...detail}) + '\\n');
async function stage(type, number) {
  event(type, {id: number});
  if (cfg.failStage === type + number) throw new Error('deliberate ' + type + number);
  if (cfg.deferStage === type + number) {
    while (!existsSync(events + '.release-' + type + number)) await delay(10);
  }
}
function emit(options) {
  const out = path.join(options.absWorkingDir, options.outfile);
  mkdirSync(path.dirname(out), {recursive: true});
  writeFileSync(out, 'fixture bundle ' + options.entryPoints[0]);
  writeFileSync(out + '.map', 'fixture map');
}
export async function build(options) {await stage('build', ++id); emit(options);}
export async function context(options) {
  const number = ++id;
  await stage('context', number);
  event('created', {id: number});
  let timer;
  return {
    async watch() {timer = setInterval(() => {}, 1000); await stage('watch', number);},
    async rebuild() {await stage('rebuild', number); emit(options);},
    dispose() {
      event('dispose', {id: number});
      clearInterval(timer);
      const behavior = cfg.disposal?.[number];
      if (behavior === 'throw') throw new Error('deliberate synchronous disposal ' + number);
      if (behavior === 'reject') return Promise.reject(new Error('deliberate rejected disposal ' + number));
      if (behavior === 'hold') return new Promise(() => {});
      if (behavior === 'release') return (async () => {
        while (!existsSync(events + '.release-dispose' + number)) await delay(10);
        event('disposed', {id: number});
      })();
      event('disposed', {id: number});
      return Promise.resolve();
    }
  };
}
`;
const childFixture = `
import {appendFileSync, mkdirSync, writeFileSync} from 'node:fs';
import path from 'node:path';
const cfg = JSON.parse(process.env.KL22_FAULT);
const event = (type, detail = {}) => appendFileSync(process.env.KL22_EVENTS, JSON.stringify({type, ...detail}) + '\\n');
const output = process.argv.find(arg => arg.startsWith('--output-path=')).slice('--output-path='.length);
const mode = cfg.child || 'success';
if (['trap-zero', 'trap-fail', 'ignore'].includes(mode)) {
  for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => {
    event('child-signal', {signal, pid: process.pid});
    if (mode !== 'ignore') process.exit(mode === 'trap-zero' ? 0 : 9);
  });
}
const index = path.resolve(output, mode === 'flat' ? 'index.html' : 'browser/index.html');
mkdirSync(path.dirname(index), {recursive: true});
writeFileSync(index, 'fixture index');
event('child-ready', {pid: process.pid, output});
if (mode === 'signal') process.kill(process.pid, cfg.childSignal || 'SIGTERM');
else if (mode === 'fail') process.exit(7);
else if (['hold', 'trap-zero', 'trap-fail', 'ignore'].includes(mode)) setInterval(() => {}, 1000);
`;
const preloadFixture = `
import childProcess from 'node:child_process';
import {appendFileSync} from 'node:fs';
import {registerHooks, syncBuiltinESMExports} from 'node:module';
const root = new URL('./', import.meta.url);
registerHooks({resolve(specifier, context, nextResolve) {
  if (specifier === 'esbuild' && context.parentURL?.endsWith('/scripts/build.mjs')) {
    return {url: new URL('esbuild-fixture.mjs', root).href, shortCircuit: true};
  }
  return nextResolve(specifier, context);
}});
const realSpawn = childProcess.spawn;
childProcess.spawn = function(command, args, options) {
  if (!args?.[0]?.endsWith('/@angular/cli/bin/ng.js')) return realSpawn(command, args, options);
  const cfg = JSON.parse(process.env.KL22_FAULT);
  if (cfg.child === 'spawn-throw') throw new Error('deliberate spawn throw');
  const child = cfg.child === 'spawn-error'
    ? realSpawn('/nonexistent-kl22-command', [], options)
    : realSpawn(command, [new URL('child-fixture.mjs', root).pathname, ...args.slice(1)], options);
  const kill = child.kill.bind(child);
  child.kill = signal => {
    appendFileSync(process.env.KL22_EVENTS, JSON.stringify({type: 'forward', signal, pid: child.pid}) + '\\n');
    return kill(signal);
  };
  return child;
};
syncBuiltinESMExports();
`;

function alive(pid) {
  try {process.kill(pid, 0); return true;} catch (error) {
    if (error.code === 'ESRCH') return false;
    throw error;
  }
}

function launch(t, {fault = {}, mode = 'development', target = 'all', watch = true, args, seed} = {}) {
  const root = mkdtempSync(path.join(tmpdir(), 'duely-kl22-'));
  const events = path.join(root, 'events.jsonl');
  mkdirSync(path.join(root, 'scripts'));
  copyFileSync(path.join(sourceRoot, 'scripts/build.mjs'), path.join(root, 'scripts/build.mjs'));
  // T10: staging derives the electron manifest's `build.electronVersion` from
  // this pin, so the fixture root needs the manifest the repository has.
  copyFileSync(path.join(sourceRoot, 'package.json'), path.join(root, 'package.json'));
  for (const name of ['electron', 'server']) {
    mkdirSync(path.join(root, name));
    copyFileSync(path.join(sourceRoot, name, 'package.json'), path.join(root, name, 'package.json'));
  }
  copyFileSync(path.join(sourceRoot, 'electron/manifest.json'), path.join(root, 'electron/manifest.json'));
  copyFileSync(path.join(sourceRoot, 'LICENSE'), path.join(root, 'LICENSE'));
  const ng = path.join(root, 'node_modules/@angular/cli/bin');
  mkdirSync(ng, {recursive: true});
  writeFileSync(path.join(ng, 'ng.js'), '');
  writeFileSync(events, '');
  writeFileSync(path.join(root, 'esbuild-fixture.mjs'), esbuildFixture);
  writeFileSync(path.join(root, 'child-fixture.mjs'), childFixture);
  writeFileSync(path.join(root, 'preload.mjs'), preloadFixture);
  if (seed) seed(root);
  const child = spawn(process.execPath, ['--import=' + path.join(root, 'preload.mjs'), 'scripts/build.mjs',
    ...(args || ['--mode=' + mode, '--target=' + target, ...(watch ? ['--watch'] : [])])], {
    cwd: root, env: {...process.env, KL22_FAULT: JSON.stringify(fault), KL22_EVENTS: events},
    stdio: ['ignore', 'pipe', 'pipe']
  });
  let stdout = '', stderr = '', result;
  child.stdout.on('data', data => {stdout += data;});
  child.stderr.on('data', data => {stderr += data;});
  const closed = new Promise((resolve, reject) => {
    child.once('error', reject);
    child.once('close', (code, signal) => {result = {code, signal}; resolve(result);});
  });
  const readEvents = () => readFileSync(events, 'utf8').trim().split('\n').filter(Boolean).map(line => JSON.parse(line));
  t.after(async () => {
    if (!result) child.kill('SIGKILL');
    await closed;
    for (const entry of readEvents().filter(entry => entry.type === 'child-ready')) {
      if (alive(entry.pid)) process.kill(entry.pid, 'SIGKILL');
    }
    rmSync(root, {recursive: true, force: true});
  });
  return {
    root, child, closed, events: readEvents,
    output: () => stdout, errors: () => stderr, result: () => result,
    release: stage => writeFileSync(events + '.release-' + stage, ''),
    async wait(predicate, label) {
      const deadline = Date.now() + 10000;
      while (!predicate()) {
        assert.equal(result, undefined, 'Exited before ' + label + ': ' + stdout + stderr);
        assert.ok(Date.now() < deadline, 'Timed out waiting for ' + label + ': ' + stdout + stderr);
        await delay(10);
      }
    },
    async ready() {await this.wait(() => stdout.includes('Watching '), 'established watch');},
    async event(type, id) {await this.wait(() => readEvents().some(entry => entry.type === type && (id === undefined || entry.id === id)), type + (id || ''));},
    async finish(code, {success = false, disposed = []} = {}) {
      assert.deepEqual(await closed, {code, signal: null}, stdout + stderr);
      assert.equal(stdout.includes('Build finished.'), success, stdout + stderr);
      assert.doesNotMatch(stderr, /UnhandledPromiseRejection|unhandled rejection/i);
      assert.deepEqual(readEvents().filter(entry => entry.type === 'dispose').map(entry => entry.id).sort(), disposed);
      for (const entry of readEvents().filter(entry => entry.type === 'child-ready')) {
        await this.waitDead(entry.pid);
      }
    },
    async waitDead(pid) {
      const deadline = Date.now() + 3000;
      while (alive(pid)) {
        assert.ok(Date.now() < deadline, 'Orphaned Angular child ' + pid);
        await delay(10);
      }
    }
  };
}

for (const signal of ['SIGINT', 'SIGTERM']) {
  test('established watch disposes every context once on ' + signal, {timeout: 15000}, async t => {
    const run = launch(t);
    await run.ready();
    run.child.kill(signal);
    await run.finish(0, {success: true, disposed: [1, 2, 3]});
  });
  test('late context creation is owned after startup ' + signal, {timeout: 15000}, async t => {
    const run = launch(t, {fault: {deferStage: 'context2'}});
    await run.event('context', 2);
    run.child.kill(signal);
    await run.wait(() => run.errors().includes('cancelling initial build'), 'signal acknowledgment');
    assert.equal(run.result(), undefined);
    run.release('context2');
    await run.finish(signal === 'SIGINT' ? 130 : 143, {disposed: [1, 2]});
    assert.equal(run.events().some(entry => entry.type === 'watch' && entry.id === 2), false);
  });
  for (const watch of [false, true]) {
    test('forwards startup ' + signal + ' to the actual Angular child, watch=' + watch, {timeout: 15000}, async t => {
      const run = launch(t, {watch, fault: {child: 'hold'}});
      await run.event('child-ready');
      run.child.kill(signal);
      await run.finish(signal === 'SIGINT' ? 130 : 143, {disposed: watch ? [1, 2, 3] : []});
      assert.ok(run.events().some(entry => entry.type === 'forward' && entry.signal === signal));
    });
  }
}

test('a first signal during failed-startup cleanup waits; the second forces', {timeout: 15000}, async t => {
  const run = launch(t, {fault: {failStage: 'context2', disposal: {1: 'hold'}}});
  await run.event('dispose', 1);
  run.child.kill('SIGTERM');
  await run.wait(() => run.errors().includes('SIGTERM; cancelling'), 'first signal');
  assert.equal(run.result(), undefined);
  assert.doesNotMatch(run.errors(), /second signal/);
  run.child.kill('SIGINT');
  await run.finish(130, {disposed: [1]});
});

test('one-shot bundling cancellation does not enter later startup stages', {timeout: 15000}, async t => {
  const run = launch(t, {watch: false, fault: {deferStage: 'build1'}});
  await run.event('build', 1);
  run.child.kill('SIGTERM');
  await run.wait(() => run.errors().includes('cancelling initial build'), 'cancellation');
  run.release('build1');
  await run.finish(143);
  assert.equal(run.events().some(entry => entry.type === 'child-ready'), false);
});

test('every independent cleanup failure is named', {timeout: 15000}, async t => {
  // KL33 added the preload bundle, so the three Node-side contexts are
  // electron/main.ts, electron/preload.ts and server/app.ts.
  const run = launch(t, {fault: {disposal: {1: 'reject', 2: 'throw', 3: 'reject'}}});
  await run.ready();
  run.child.kill('SIGTERM');
  await run.finish(1, {success: true, disposed: [1, 2, 3]});
  assert.match(run.errors(), /dispose electron\/main.ts/);
  assert.match(run.errors(), /dispose electron\/preload.ts/);
  assert.match(run.errors(), /dispose server\/app.ts/);
});

for (const behavior of ['reject', 'throw']) {
  test('all-settled cleanup captures ' + behavior + ' and waits for other disposal', {timeout: 15000}, async t => {
    const run = launch(t, {fault: {disposal: {1: behavior, 2: 'release'}}});
    await run.ready();
    run.child.kill('SIGTERM');
    await run.event('dispose', 2);
    await run.wait(() => run.errors().includes('dispose electron/main.ts'), 'disposal failure');
    assert.equal(run.result(), undefined);
    run.release('dispose2');
    await run.finish(1, {success: true, disposed: [1, 2, 3]});
    assert.ok(run.events().some(entry => entry.type === 'disposed' && entry.id === 2));
  });
}

// KL33: the bundle order is electron/main.ts (1), electron/preload.ts (2) and
// server/app.ts (3), so a failure at stage N leaves exactly N-1 contexts owned.
const partialFailures = new Map([
  ['context2', [1]], ['context3', [1, 2]],
  ['watch1', [1]], ['rebuild1', [1]],
  ['watch2', [1, 2]], ['rebuild2', [1, 2]],
  ['watch3', [1, 2, 3]], ['rebuild3', [1, 2, 3]]
]);
for (const [failStage, kept] of partialFailures) {
  test('partial startup failure at ' + failStage + ' cleans created contexts', {timeout: 15000}, async t => {
    const run = launch(t, {fault: {failStage}});
    await run.finish(1, {disposed: kept});
    assert.match(run.errors(), new RegExp('deliberate ' + failStage));
  });
}

for (const deferStage of ['watch1', 'rebuild1', 'watch2', 'rebuild2']) {
  test('startup cancellation during ' + deferStage + ' never reports success', {timeout: 15000}, async t => {
    const run = launch(t, {fault: {deferStage}});
    await run.event(deferStage.startsWith('watch') ? 'watch' : 'rebuild', Number(deferStage.slice(-1)));
    run.child.kill('SIGINT');
    await run.wait(() => run.errors().includes('cancelling initial build'), 'cancellation');
    run.release(deferStage);
    await run.finish(130, {disposed: deferStage.endsWith('1') ? [1] : [1, 2]});
  });
}

for (const child of ['trap-zero', 'trap-fail']) {
  test('child ' + child + ' cannot turn cancellation into success', {timeout: 15000}, async t => {
    const run = launch(t, {fault: {child}});
    await run.event('child-ready');
    run.child.kill('SIGTERM');
    await run.finish(child === 'trap-zero' ? 143 : 1, {disposed: [1, 2, 3]});
    if (child === 'trap-fail') assert.match(run.errors(), /exited with code 9/);
  });
}

for (const signal of ['SIGINT', 'SIGTERM']) {
  test('independent Angular ' + signal + ' is a named failure', {timeout: 15000}, async t => {
    const run = launch(t, {fault: {child: 'signal', childSignal: signal}});
    await run.finish(1, {disposed: [1, 2, 3]});
    assert.match(run.errors(), new RegExp('terminated by ' + signal));
    assert.doesNotMatch(run.errors(), /code null/);
  });
}
for (const child of ['fail', 'spawn-error', 'spawn-throw', 'flat']) {
  test('Angular ' + child + ' failure cleans watchers', {timeout: 15000}, async t => {
    const run = launch(t, {fault: {child}});
    await run.finish(1, {disposed: [1, 2, 3]});
    assert.match(run.errors(), child === 'fail' ? /exited with code 7/ : child === 'flat' ? /did not produce.*browser\/index.html/ : child === 'spawn-error' ? /ENOENT/ : /deliberate spawn throw/);
  });
}

for (const second of ['SIGINT', 'SIGTERM']) {
  test('second ' + second + ' forces pending cleanup without duplicate disposal', {timeout: 15000}, async t => {
    const run = launch(t, {fault: {disposal: {1: 'reject', 2: 'hold'}}});
    await run.ready();
    run.child.kill(second === 'SIGINT' ? 'SIGTERM' : 'SIGINT');
    await run.event('dispose', 2);
    run.child.kill(second);
    await run.finish(second === 'SIGINT' ? 130 : 143, {success: true, disposed: [1, 2, 3]});
    assert.match(run.errors(), new RegExp('second signal ' + second + '; forcing shutdown'));
  });
  test('second ' + second + ' terminates an ignoring real child without an orphan', {timeout: 15000}, async t => {
    const run = launch(t, {fault: {child: 'ignore'}});
    await run.event('child-ready');
    run.child.kill('SIGTERM');
    await run.event('child-signal');
    run.child.kill(second);
    await run.finish(second === 'SIGINT' ? 130 : 143, {disposed: [1, 2, 3]});
    assert.ok(run.events().some(entry => entry.type === 'forward' && entry.signal === 'SIGKILL'));
  });
}

for (const mode of ['development', 'production']) {
  for (const target of ['all', 'server', 'electron']) {
    test('one-shot ' + mode + '/' + target + ' preserves output layout and manifests', {timeout: 15000}, async t => {
      const run = launch(t, {mode, target, watch: false});
      await run.finish(0, {success: true});
      const emitted = file => existsSync(path.join(run.root, 'dist', file));
      assert.equal(emitted('server/app.js'), target !== 'electron');
      assert.equal(emitted('server/static/browser/index.html'), target !== 'electron');
      assert.equal(emitted('electron/index.js'), target !== 'server');
      assert.equal(emitted('electron/preload.js'), target !== 'server');
      const electronStatic = target === 'electron' || (target === 'all' && mode === 'production');
      assert.equal(emitted('electron/static/browser/index.html'), electronStatic);
      if (target !== 'electron') assert.equal(readFileSync(path.join(run.root, 'dist/server/package.json'), 'utf8'), readFileSync(path.join(sourceRoot, 'server/package.json'), 'utf8'));
      if (electronStatic) {
        assert.equal(readFileSync(path.join(run.root, 'dist/electron/manifest.json'), 'utf8'), readFileSync(path.join(sourceRoot, 'electron/manifest.json'), 'utf8'));
        assert.equal(readFileSync(path.join(run.root, 'dist/electron/LICENSE'), 'utf8'), readFileSync(path.join(sourceRoot, 'LICENSE'), 'utf8'));
        // T10: the staged manifest is derived, not copied - it carries the root pin, so
        // electron-builder cannot resolve a runtime from stray node_modules.
        const staged = JSON.parse(readFileSync(path.join(run.root, 'dist/electron/package.json'), 'utf8'));
        const source = JSON.parse(readFileSync(path.join(sourceRoot, 'electron/package.json'), 'utf8'));
        const pin = JSON.parse(readFileSync(path.join(sourceRoot, 'package.json'), 'utf8')).devDependencies.electron;
        assert.deepEqual(staged, {...source, build: {...source.build, electronVersion: pin}});
      }
    });
  }
}

test('staging drops electron dependency residue and keeps the declared runtime', {timeout: 15000}, async t => {
  const run = launch(t, {mode: 'production', target: 'electron', watch: false, seed: root => {
    const stray = path.join(root, 'dist/electron/node_modules/electron');
    mkdirSync(stray, {recursive: true});
    writeFileSync(path.join(stray, 'package.json'), JSON.stringify({name: 'electron', version: '45.2.3'}));
    writeFileSync(path.join(root, 'dist/electron/package-lock.json'), '{}');
  }});
  await run.finish(0, {success: true});
  assert.equal(existsSync(path.join(run.root, 'dist/electron/node_modules')), false, 'stale node_modules survived staging');
  assert.equal(existsSync(path.join(run.root, 'dist/electron/package-lock.json')), false, 'stale lockfile survived staging');
  const staged = JSON.parse(readFileSync(path.join(run.root, 'dist/electron/package.json'), 'utf8'));
  const pin = JSON.parse(readFileSync(path.join(sourceRoot, 'package.json'), 'utf8')).devDependencies.electron;
  assert.equal(staged.build.electronVersion, pin);
  assert.match(run.output(), /removed stale dist\/electron\/node_modules/);
});

test('a pin that disagrees between the manifests fails the build', {timeout: 15000}, async t => {
  const run = launch(t, {mode: 'production', target: 'electron', watch: false, seed: root => {
    const manifest = JSON.parse(readFileSync(path.join(root, 'electron/package.json'), 'utf8'));
    manifest.devDependencies = {...manifest.devDependencies, electron: '45.2.3'};
    writeFileSync(path.join(root, 'electron/package.json'), JSON.stringify(manifest, null, 2));
  }});
  await run.finish(1);
  assert.match(run.errors(), /electron\/package\.json pins electron/);
});

test('help remains successful and invalid arguments remain failures', {timeout: 15000}, async t => {
  const help = launch(t, {args: ['--help']});
  assert.deepEqual(await help.closed, {code: 0, signal: null});
  assert.match(help.output(), /Usage: node scripts\/build.mjs/);
  const invalid = launch(t, {args: ['--target=invalid']});
  await invalid.finish(1);
  assert.match(invalid.errors(), /--target must be/);
});
