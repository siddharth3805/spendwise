const express = require('express');
const controller = require('../controllers/expenseController');
const validate = require('../middleware/validate');
const { createRules, updateRules, idRules } = require('../middleware/expenseValidators');

const router = express.Router();

router
  .route('/')
  .get(controller.getExpenses)
  .post(createRules, validate, controller.createExpense);

router
  .route('/:id')
  .get(idRules, validate, controller.getExpense)
  .patch(updateRules, validate, controller.updateExpense)
  .delete(idRules, validate, controller.deleteExpense);

module.exports = router;
