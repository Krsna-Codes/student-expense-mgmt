const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const ExpenseSchema = new Schema({
  amount: { type: Number, required: true },
  category: { type: String, required: true },
  date: { type: Date, required: true },
  description: String,
  merchant: String,
  tags: [String]
}, { timestamps: true });

module.exports = mongoose.model('Expense', ExpenseSchema);
