#!/bin/sh
# Duely housekeeping — the post-commit cycle every agent runs identically.
# Portable to macOS sh and Linux sh; run it on the host, where the Git store lives.
#
#   sh scripts/housekeeping.sh [--dry-run] [--docker] [--build-output]
#
# In order:
#   1. `git gc`, then `git fsck`; a non-zero fsck fails the run.
#   2. The porcelain count, reported and never changed. A dirty tree means the task
#      that produced the Playwright report and results is not committed yet, so
#      step 5 is skipped.
#   3. `.commit-msg-tmp` at the root, which the commit contract leaves behind.
#   4. `.angular/cache`, rebuilt on the next compile.
#   5. The contents of `playwright-report/` and `test-results/`, kept by the task
#      that produced them until that task is committed. Pruning the results also
#      removes `.last-run.json`, so `--last-failed` forgets until the next run.
#   6. `dist/` with --build-output, when nothing is serving it.
#   7. This compose project's containers and dangling images with --docker: running
#      ones are stopped, then removed, then `docker system df` for the record. The
#      build cache is daemon-global and is deliberately not pruned. A preview runs
#      when the user or a development step starts one; housekeeping does not keep
#      one alive.
#
# Never touched: `.git/duely-batch-*` evidence, tracked sources, `node_modules`,
# `TODO-notes-he.md`, or containers and images of another project.
set -u

usage() {
  cat <<'USAGE'
Usage: sh scripts/housekeeping.sh [--dry-run] [--docker] [--build-output]

  --dry-run       print what would be removed, change nothing
  --docker        also remove stopped containers and dangling images of this
                  compose project, and report `docker system df`
  --build-output  also remove dist/
USAGE
}

dry_run=0
do_docker=0
do_dist=0
for arg in "$@"; do
  case $arg in
    --dry-run) dry_run=1 ;;
    --docker) do_docker=1 ;;
    --build-output) do_dist=1 ;;
    -h|--help) usage; exit 0 ;;
    *) echo "housekeeping: unknown argument: $arg" >&2; usage >&2; exit 2 ;;
  esac
done

script_dir=$(dirname "$0")
root=$(cd "$script_dir/.." && pwd) || { echo "housekeeping: cannot locate the repository root" >&2; exit 1; }
cd "$root" || { echo "housekeeping: cannot enter $root" >&2; exit 1; }

fail=0
reclaimed=0

say() {
  printf '  %-10s %-24s %s\n' "$1" "$2" "$3"
}

# Kilobytes occupied by a path, 0 when it is missing or unreadable.
kb() {
  kb_value=$(du -sk "$1" 2>/dev/null | awk 'NR == 1 { print $1 + 0 }')
  echo "${kb_value:-0}"
}

human() {
  awk -v k="$1" 'BEGIN {
    b = k * 1024
    if (b >= 1073741824) printf "%.1f GB", b / 1073741824
    else if (b >= 1048576) printf "%.1f MB", b / 1048576
    else if (b >= 1024) printf "%.1f KB", b / 1024
    else printf "%d B", b
  }'
}

# Empties a directory, keeping the directory itself. $1 label, $2 path.
prune_contents() {
  pc_label=$1
  pc_path=$2
  case $pc_path in
    ''|/|.|..) echo "housekeeping: refusing to prune '$pc_path'" >&2; exit 1 ;;
  esac
  if [ ! -d "$pc_path" ]; then say "$pc_label" "$pc_path" "absent"; return; fi
  pc_size=$(kb "$pc_path")
  if [ "$pc_size" -eq 0 ]; then say "$pc_label" "$pc_path" "already empty"; return; fi
  if [ "$dry_run" -eq 1 ]; then say "$pc_label" "$pc_path" "would free $(human "$pc_size")"; return; fi
  rm -rf "$pc_path"/* "$pc_path"/.[!.]* "$pc_path"/..?* 2>/dev/null
  pc_now=$(kb "$pc_path")
  reclaimed=$((reclaimed + pc_size - pc_now))
  say "$pc_label" "$pc_path" "freed $(human "$((pc_size - pc_now))")"
}

echo "housekeeping: $root"

echo "git integrity"
git_before=$(kb .git)
if [ "$dry_run" -eq 1 ]; then
  say git gc "skipped (--dry-run)"
elif git gc --quiet; then
  say git gc "done"
else
  fail=$((fail + 1))
  say git gc "FAILED"
fi
# BSD mktemp requires a template; the six X's are enough for GNU too.
fsck_log=$(mktemp "${TMPDIR:-/tmp}/duely-fsck.XXXXXX") || { echo "housekeeping: mktemp failed" >&2; exit 1; }
if git fsck --no-progress >"$fsck_log" 2>&1; then
  say git fsck "clean"
else
  fail=$((fail + 1))
  say git fsck "FAILED"
  sed -n '1,5p' "$fsck_log" | sed 's/^/    /'
fi
rm -f "$fsck_log"
if [ "$dry_run" -eq 0 ]; then
  git_after=$(kb .git)
  git_freed=$((git_before - git_after))
  [ "$git_freed" -gt 0 ] && reclaimed=$((reclaimed + git_freed))
  [ "$git_freed" -gt 0 ] && say git gc "freed $(human "$git_freed")"
fi

echo "worktree"
dirty=$(git status --porcelain)
# This cycle's own temp file is reported under artefacts, not counted as work in the
# tree; otherwise a run that only has that file left would gate its own pruning shut.
work=$(printf '%s\n' "$dirty" | awk 'NF' | grep -vxF '?? .commit-msg-tmp')
dirty_count=$(printf '%s\n' "$work" | awk 'NF' | wc -l | tr -d ' ')
if [ "$dirty_count" -eq 0 ]; then
  say worktree porcelain "clean"
else
  say worktree porcelain "$dirty_count path(s) changed"
  printf '%s\n' "$work" | sed -n '1,5p' | sed 's/^/    /'
  [ "$dirty_count" -gt 5 ] && echo "    ... $((dirty_count - 5)) more"
fi

echo "artefacts"
if [ -f .commit-msg-tmp ]; then
  if git ls-files --error-unmatch .commit-msg-tmp >/dev/null 2>&1; then
    say temp .commit-msg-tmp "tracked: left alone"
  elif [ "$dry_run" -eq 1 ]; then
    say temp .commit-msg-tmp "would remove"
  else
    rm -f .commit-msg-tmp
    say temp .commit-msg-tmp "removed"
  fi
else
  say temp .commit-msg-tmp "absent"
fi

prune_contents cache .angular/cache

if [ -d playwright-report ]; then
  if [ "$dirty_count" -eq 0 ]; then
    prune_contents report playwright-report
  else
    say report playwright-report "kept: uncommitted work in the tree"
  fi
else
  say report playwright-report "absent"
fi

# The runner's own output directory: `calendar.ics` and screenshots from the
# specs, their hashed copies under `attachments/`, and `.last-run.json`.
if [ -d test-results ]; then
  if [ "$dirty_count" -eq 0 ]; then
    prune_contents results test-results
  else
    say results test-results "kept: uncommitted work in the tree"
  fi
else
  say results test-results "absent"
fi

if [ "$do_dist" -eq 1 ]; then
  prune_contents build dist
else
  say build dist "skipped (--build-output not given)"
fi

echo "docker"
if [ "$do_docker" -eq 1 ]; then
  if ! command -v docker >/dev/null 2>&1; then
    fail=$((fail + 1)); say docker "-" "not installed"
  else
    project=$(basename "$root")  # compose names the project after its directory
    # A preview is started on request or by a development step. --docker stops this
    # project's containers and removes them; nothing keeps one alive between runs.
    running=$(docker ps -q --filter "label=com.docker.compose.project=$project" 2>/dev/null)
    if [ -z "$running" ]; then
      say docker containers "none running"
    elif [ "$dry_run" -eq 1 ]; then
      say docker containers "would stop $(printf '%s\n' "$running" | wc -l | tr -d ' ')"
    else
      # shellcheck disable=SC2086 # one id per word, by design
      if docker stop $running >/dev/null; then
        say docker containers "stopped $(printf '%s\n' "$running" | wc -l | tr -d ' ')"
      else
        fail=$((fail + 1)); say docker containers "FAILED to stop"
      fi
    fi
    stopped=$(docker ps -aq --filter "label=com.docker.compose.project=$project" --filter "status=exited" 2>/dev/null)
    if [ -z "$stopped" ]; then
      say docker "stopped containers" "none"
    elif [ "$dry_run" -eq 1 ]; then
      say docker "stopped containers" "would remove $(printf '%s\n' "$stopped" | wc -l | tr -d ' ')"
    else
      # shellcheck disable=SC2086 # one id per word, by design
      docker rm $stopped >/dev/null && say docker "stopped containers" "removed $(printf '%s\n' "$stopped" | wc -l | tr -d ' ')"
    fi
    dangling=$(docker images -aq --filter "dangling=true" --filter "label=com.docker.compose.project=$project" 2>/dev/null)
    if [ -z "$dangling" ]; then
      say docker "dangling images" "none"
    elif [ "$dry_run" -eq 1 ]; then
      say docker "dangling images" "would remove $(printf '%s\n' "$dangling" | wc -l | tr -d ' ')"
    else
      # shellcheck disable=SC2086 # one id per word, by design
      docker rmi $dangling >/dev/null && say docker "dangling images" "removed $(printf '%s\n' "$dangling" | wc -l | tr -d ' ')"
    fi
    docker system df 2>/dev/null | sed 's/^/    /'
  fi
else
  say docker "-" "skipped (--docker not given)"
fi

echo
if [ "$fail" -gt 0 ]; then
  echo "housekeeping: $fail failure(s), reclaimed $(human "$reclaimed")"
  exit 1
fi
echo "housekeeping: ok, reclaimed $(human "$reclaimed")"
