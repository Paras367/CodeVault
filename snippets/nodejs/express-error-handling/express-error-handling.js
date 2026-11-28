// CVX-NODE-004 | Express error kit (ESM)
export class AppError extends Error {
  constructor(status = 500, message = 'Internal Server Error', code = 'INTERNAL', details) {
    super(message); this.name = 'AppError'; this.status = status; this.code = code; this.details = details; this.expose = status < 500;
  }
}
export const asyncHandler = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
export const notFound = (req, _res, next) => next(new AppError(404, `Route not found: ${req.method} ${req.originalUrl}`, 'NOT_FOUND'));
export function errorHandler({ log = console, isProd = process.env.NODE_ENV === 'production' } = {}) {
  // eslint-disable-next-line no-unused-vars
  return (err, req, res, _next) => {
    const status = Number.isInteger(err.status) ? err.status : 500;
    if (status >= 500) log.error?.(err);
    res.status(status).json({
      error: { code: err.code ?? 'INTERNAL', message: status < 500 || !isProd ? err.message : 'Internal Server Error', ...(err.details && status < 500 ? { details: err.details } : {}) },
    });
  };
}
