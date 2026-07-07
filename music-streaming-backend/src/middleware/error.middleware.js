const logger = require("../utils/logger");

const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;

  const message = err.message || "Internal Server Error";

  /*
    ====================================
    Don't Log Expected Auth Errors
    ====================================
    */

  const isExpectedAuthError =
    statusCode === 401 &&
    (message === "Access Token Required" ||
      message === "Invalid or Expired Access Token" ||
      message === "Refresh Token Required" ||
      message === "Invalid or Expired Refresh Token");

  if (!isExpectedAuthError) {
    logger.error({
      message,

      stack: err.stack,

      url: req.originalUrl,

      method: req.method,
    });
  }

  return res.status(statusCode).json({
    success: false,

    message,

    errors: err.errors || [],

    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
};

module.exports = errorHandler;
