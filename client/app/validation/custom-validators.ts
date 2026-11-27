/*
 * This file defines additional form validators for numeric inputs
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * A class containing curried Validator functions required for
 * parsing the structure of our forms
 */
export class CustomValidators {
  /**
   * Generates a function that checks whether the supplied
   * value is smaller than the provided maximum
   * @return Validator function
   */
  public static max(max: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value as number;
      return value <= max ? null : {'max': value};
    };
  }

  /**
   * Generates a function that rejects fractional values.
   *
   * A recurrence COUNT describes whole occurrences; 2.5 is not representable in
   * RFC 5545 and must not be truncated silently.
   * @return Validator function
   */
  public static integer(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value as unknown;
      if (value === null || value === undefined || value === '') {
        return null;
      }
      return Number.isInteger(Number(value)) ? null : {'integer': value};
    };
  }

  /**
   * Generates a function that checks whether the supplied
   * value is greater than the provided minimum
   * @return Validator function
   */
  public static min(min: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value as number;
      return value >= min ? null : {'min': value};
    };
  }
}
