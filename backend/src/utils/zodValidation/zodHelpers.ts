/**
 * @summary
 * Reusable Zod validation schemas and helpers.
 * Provides common validation patterns for consistent data validation.
 *
 * @module utils/zodValidation/zodHelpers
 */

import { z } from 'zod';

/**
 * @rule {be-zod-chaining-order}
 * Validators MUST come BEFORE .nullable() or .optional()
 */

export const zString = z.string().min(1);
export const zNullableString = (maxLength?: number) => {
  let schema = z.string();
  if (maxLength) {
    schema = schema.max(maxLength);
  }
  return schema.nullable();
};

export const zName = z.string().min(1).max(200);
export const zNullableDescription = z.string().max(500).nullable();

export const zEmail = z.string().email().max(255);
export const zNullableEmail = z.string().email().max(255).nullable();

export const zPhone = z.string().min(1).max(20);
export const zNullablePhone = z.string().max(20).nullable();

export const zFK = z.number().int().positive();
export const zNullableFK = z.number().int().positive().nullable();

export const zBit = z.union([z.literal(0), z.literal(1)]);

export const zDate = z.coerce.date();
export const zNullableDate = z.coerce.date().nullable();

export const zNumeric = z.number();
export const zNullableNumeric = z.number().nullable();

export const zPrice = z.number().min(0);
export const zNullablePrice = z.number().min(0).nullable();
