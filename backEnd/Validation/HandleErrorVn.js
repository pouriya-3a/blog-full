import { HandleERROR } from "vanta-api";
import { validationResult } from "express-validator";

// Validation middleware
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map((error) => ({
      field: error.param,
      message: error.msg,
    }));
    return next(new HandleERROR("Validation failed", 422, errorMessages));
  }
  next();
};
export default handleValidationErrors
