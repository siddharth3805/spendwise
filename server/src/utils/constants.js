// Single source of truth for allowed categories.
// Used by both the Mongoose model and the request validators.
const CATEGORIES = [
  'Food',
  'Transport',
  'Shopping',
  'Bills',
  'Entertainment',
  'Health',
  'Education',
  'Other',
];
module.exports = { CATEGORIES };
