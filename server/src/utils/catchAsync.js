// Wraps an async controller so any rejected promise is passed to next(),
// which sends it to the central error handler. No try/catch in every controller.
module.exports = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);
