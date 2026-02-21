import { body, validationResult } from "express-validator";

const handleValidationError = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: "Validation failed",
    });
  }
  next();
};

export default handleValidationError;
