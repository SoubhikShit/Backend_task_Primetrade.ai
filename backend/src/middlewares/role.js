const ApiError = require("../utils/ApiError");

const allowRoles = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return next(new ApiError("Forbidden: insufficient permissions", 403));
  }

  next();
};

module.exports = { allowRoles };
