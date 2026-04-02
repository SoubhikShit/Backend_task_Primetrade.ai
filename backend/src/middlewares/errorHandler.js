const ApiError = require("../utils/ApiError");

const handleMongooseError = (err) => {
  if (err.name === "CastError") {
    return new ApiError("Invalid resource id", 400);
  }

  if (err.code === 11000) {
    return new ApiError("Duplicate field value", 409);
  }

  return err;
};

const errorHandler = (err, req, res, next) => {
  let error = err;

  error = handleMongooseError(error);

  const statusCode = error.statusCode || 500;
  const message = error.message || "Internal server error";

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV !== "production" && { stack: error.stack })
  });
};

module.exports = errorHandler;
