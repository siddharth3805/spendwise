const mongoose = require('mongoose');
const { CATEGORIES } = require('../utils/constants');

const expenseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [100, 'Title must be at most 100 characters'],
    },
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: [0.01, 'Amount must be greater than 0'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: CATEGORIES,
        message: `Category must be one of: ${CATEGORIES.join(', ')}`,
      },
    },
    date: {
      type: Date,
      default: Date.now,
    },
    note: {
      type: String,
      trim: true,
      maxlength: [300, 'Note must be at most 300 characters'],
    },
  },
  { timestamps: true } // adds createdAt and updatedAt automatically
);

// Most queries sort/filter by date, so index it.
expenseSchema.index({ date: -1 });

module.exports = mongoose.model('Expense', expenseSchema);
