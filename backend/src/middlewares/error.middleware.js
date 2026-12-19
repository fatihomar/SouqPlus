import logger from '../utils/logger.js';
import { monitorError } from '../utils/errorMonitor.js';

/**
 * Global Error Handler Middleware
 */
const errorMiddleware = (err, req, res, next) => {
  const requestId = req.id || 'unknown';
  
  // 1. Internal Logging & Monitoring
  logger.error(err.message, {
    requestId,
    method: req.method,
    path: req.originalUrl,
    userId: req.user?.id || 'unauthenticated',
    errorName: err.name,
    stack: err.stack,
  });

  monitorError(err, req);

  // 2. Prepare Public Error Response
  let status = err.statusCode || err.status || 500;
  let errorCode = err.code || 'SERVER_ERROR';

  if (err.code === 'EBADCSRFTOKEN') {
    status = 403;
    errorCode = 'INVALID_CSRF_TOKEN';
  } else if (status === 500) {
    errorCode = 'SERVER_ERROR';
  } else {
    errorCode = err.code || 'BAD_REQUEST';
  }

  // Handle known Prisma Errors
  if (err.code === 'P2002') {
    status = 409;
    errorCode = 'CONFLICT';
  } else if (err.code === 'P2025') {
    status = 404;
    errorCode = 'NOT_FOUND';
  } else if (err.name === 'PrismaClientKnownRequestError') {
    status = 400;
    errorCode = 'DATABASE_ERROR';
  }

  // 3. Send Response (never leak raw internal messages on 500 errors)
  const publicMessage = status === 500 ? 'SERVER_ERROR' : (err.message || errorCode);
  res.status(status).json({
    success: false,
    error: {
      code: errorCode,
      message: publicMessage
    },
    requestId
  });
};

export default errorMiddleware;
