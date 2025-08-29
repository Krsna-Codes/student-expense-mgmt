const router = require('express').Router();
const Expense = require('../models/Expense');

// Create expense
router.post('/', async (req, res) => {
  try {
    const doc = await Expense.create(req.body);
    res.json(doc);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get expenses for a given year & month (month is 1-based)
router.get('/:year/:month', async (req, res) => {
  try {
    const { year, month } = req.params;
    const start = new Date(Number(year), Number(month) - 1, 1);
    const end = new Date(Number(year), Number(month), 1);
    const items = await Expense.find({ date: { $gte: start, $lt: end } }).sort({ date: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
