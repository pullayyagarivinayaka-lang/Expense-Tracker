const mongoose = require('mongoose');
const CATEGORIES = ['Food', 'Transport', 'Bills', 'Shopping', 'Health', 'Other'];

const expenseSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required'], trim: true, maxlength: [100, 'Title max 100 chars'] },
  amount: { type: Number, required: [true, 'Amount is required'], min: [0.01, 'Amount must be at least 0.01'] },
  category: { type: String, enum: { values: CATEGORIES, message: 'Invalid category' }, default: 'Other' },
  date: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('Expense', expenseSchema);
module.exports.CATEGORIES = CATEGORIES;
