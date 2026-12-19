// Custom error carrying an HTTP status code.
// Lets controllers do: throw new AppError('Expense not found', 404)
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true; // a known, expected error (not a bug)
  }
}

module.exports = AppError;
