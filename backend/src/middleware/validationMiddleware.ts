/**
 * @summary
 * Request validation middleware using Zod schemas.
 * Validates request body, params, and query parameters.
 *
 * @module middleware/validationMiddleware
 */

import { Request, Response, NextFunction } from 'express';
import { z, ZodSchema } from 'zod';

/**
 * @function validationMiddleware
 * @description Creates validation middleware for request data
 *
 * @param {ZodSchema} schema - Zod validation schema
 * @param {string} source - Source of data to validate ('body' | 'params' | 'query')
 *
 * @returns {Function} Express middleware function
 *
 * @throws {ValidationError} When validation fails
 */
export function validationMiddleware(
  schema: ZodSchema,
  source: 'body' | 'params' | 'query' = 'body'
) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const validated = await schema.parseAsync(req[source]);
      req[source] = validated;
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Request validation failed',
            details: error.errors.map((err) => ({
              field: err.path.join('.'),
              message: err.message,
            })),
          },
          timestamp: new Date().toISOString(),
        });
      } else {
        next(error);
      }
    }
  };
}
