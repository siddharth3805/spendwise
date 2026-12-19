const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();

// Security headers
app.use(helmet());
// Allow only our React client to call this API
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
// Parse JSON request bodies
app.use(express.json());
// Request logging (skipped during tests to keep output clean)
if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'));

// Health check: lets us (and deploy platforms) verify the API is up
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

module.exports = app;
