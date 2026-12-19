const { body, param } = require('express-validator');
const { CATEGORIES } = require('../utils/constants');

const idParam = [param('id').isMongoId().withMessage('Invalid expense id')];

// isCreate = true  -> title, amount, category are required
// isCreate = false -> all fields optional (partial update), but validated if present
const bodyRules = (isCreate) => {
  const field = (name) => (isCreate ? body(name) : body(name).optional());

  return [
    field('title')
      .trim()
      .notEmpty().withMessage('Title is required')
      .isLength({ max: 100 }).withMessage('Title must be at most 100 characters'),
    field('amount')
      .isFloat({ gt: 0 }).withMessage('Amount must be a number greater than 0')
      .toFloat(),
    field('category')
      .isIn(CATEGORIES).withMessage(`Category must be one of: ${CATEGORIES.join(', ')}`),
    body('date')
      .optional()
      .isISO8601().withMessage('Date must be a valid date (YYYY-MM-DD)')
      .toDate(),
    body('note')
      .optional()
      .trim()
      .isLength({ max: 300 }).withMessage('Note must be at most 300 characters'),
  ];
};

module.exports = {
  createRules: bodyRules(true),
  updateRules: [...idParam, ...bodyRules(false)],
  idRules: idParam,
};
