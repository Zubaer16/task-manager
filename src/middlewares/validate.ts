import { Request, Response, NextFunction } from 'express'
import { ZodType } from 'zod'

export const validate =
  (schema: ZodType<any>) =>
  (req: Request, _res: Response, next: NextFunction) => {
    try {
      schema.parse({
        body: req.body,
        params: req.params,
        query: req.query,
      })
      next()
    } catch (err: any) {
      next({
        statusCode: 400,
        message:
          err.errors?.map((e: any) => e.message).join(', ') ||
          'Validation error',
      })
    }
  }
