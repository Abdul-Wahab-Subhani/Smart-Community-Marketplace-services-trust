const ApiError = require('../utils/ApiError');

// Converts thrown errors (Mongoose, JWT, custom ApiError, etc.) into a
// consistent JSON error shape and logs unexpected ones server-side.
const errorHandler = (err, req, res, next) => {
  let error = err;

  if (!(error instanceof ApiError)) {
    let statusCode = error.statusCode || 500;
    let message = error.message || 'Internal Server Error';
    const errors = [];

    if (error.name === 'CastError') {
      statusCode = 400;
      message = `Invalid value for field '${error.path}'`;
    }

    if (error.name === 'ValidationError') {
      statusCode = 400;
      message = 'Validation failed';
      Object.values(error.errors).forEach((e) => errors.push(e.message));
    }

    if (error.code === 11000) {
      statusCode = 409;
      const field = Object.keys(error.keyValue || {})[0];
      message = field ? `${field} already in use` : 'Duplicate field value';
    }

    if (error.name === 'JsonWebTokenError') {
      statusCode = 401;
      message = 'Invalid authentication token';
    }

    if (error.name === 'TokenExpiredError') {
      statusCode = 401;
      message = 'Authentication token has expired';
    }

    error = new ApiError(statusCode, message, errors);
  }

  if (process.env.NODE_ENV !== 'production') {
    console.error(`[error] ${req.method} ${req.originalUrl} -> ${error.statusCode} ${error.message}`);
    if (error.statusCode === 500) console.error(err.stack);
  }

  return res.status(error.statusCode || 500).json({
    success: false,
    statusCode: error.statusCode || 500,
    message: error.message || 'Internal Server Error',
    errors: error.errors || [],
  });
};

const notFound = (req, res, next) => {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
};

module.exports = { errorHandler, notFound };
