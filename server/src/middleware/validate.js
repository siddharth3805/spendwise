const { validationResult } = require('express-validator');

// Runs after the validation chains. If any rule failed, respond 400
// with a clean list of field errors; otherwise continue to the controller.
module.exports = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();

  return res.status(400).json({
    success: false,
    message: 'Validation failed',
    details: errors.array().map((e) => ({ field: e.path, message: e.msg })),
  });
};
