const Expense = require('../models/Expense');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

// Only these fields can be set by the client (prevents mass assignment).
const ALLOWED = ['title', 'amount', 'category', 'date', 'note'];
const pickAllowed = (body) =>
  ALLOWED.reduce((acc, key) => (body[key] !== undefined ? { ...acc, [key]: body[key] } : acc), {});

// POST /api/expenses  -> 201 Created
exports.createExpense = catchAsync(async (req, res) => {
  const expense = await Expense.create(pickAllowed(req.body));
  res.status(201).json({ success: true, data: expense });
});

// GET /api/expenses  -> 200 (filters and pagination are added in Phase 3)
exports.getExpenses = catchAsync(async (req, res) => {
  const expenses = await Expense.find().sort({ date: -1, createdAt: -1 });
  res.status(200).json({ success: true, count: expenses.length, data: expenses });
});

// GET /api/expenses/:id  -> 200 or 404
exports.getExpense = catchAsync(async (req, res) => {
  const expense = await Expense.findById(req.params.id);
  if (!expense) throw new AppError('Expense not found', 404);
  res.status(200).json({ success: true, data: expense });
});

// PATCH /api/expenses/:id  -> 200 or 404
exports.updateExpense = catchAsync(async (req, res) => {
  const expense = await Expense.findByIdAndUpdate(req.params.id, pickAllowed(req.body), {
    new: true, // return the updated document
    runValidators: true, // re-run schema validation on update
  });
  if (!expense) throw new AppError('Expense not found', 404);
  res.status(200).json({ success: true, data: expense });
});

// DELETE /api/expenses/:id  -> 204 No Content or 404
exports.deleteExpense = catchAsync(async (req, res) => {
  const expense = await Expense.findByIdAndDelete(req.params.id);
  if (!expense) throw new AppError('Expense not found', 404);
  res.status(204).send();
});
