const router = require('express').Router();
const Expense = require('../models/Expense');
const { makeSuggestions } = require('../services/suggestions');

// summary endpoint: ?year=2025&month=8
router.get('/summary', async (req, res) => {
  try {
    const year = Number(req.query.year);
    const month = Number(req.query.month);
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 1);
    const items = await Expense.find({ date: { $gte: start, $lt: end } });
    const byCat = items.reduce((a, e) => { a[e.category] = (a[e.category] || 0) + e.amount; return a; }, {});
    const total = items.reduce((s, e) => s + e.amount, 0);
    const suggestions = makeSuggestions({ byCat, total, monthlyBudget: null }); // pass budget later when user profile exists
    res.json({ items, total, byCat, suggestions });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// forecast (naive avg of last 3 months)
router.get('/forecast', async (req, res) => {
  try {
    // aggregate monthly totals for last 6 months
    const months = await Expense.aggregate([
      { $group: {
          _id: { year: { $year: "$date" }, month: { $month: "$date" } },
          total: { $sum: "$amount" }
        }
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } }
    ]);
    // flatten to [{year,month,total}, ...]
    const rows = months.map(m => ({ year: m._id.year, month: m._id.month, total: m.total }));
    // get last 3 months totals
    const last3 = rows.slice(-3);
    if (last3.length < 1) return res.json({ prediction: null, reason: 'need more data' });
    const avg = Math.round(last3.reduce((s,r)=>s+r.total,0) / last3.length);
    res.json({ prediction: avg, basis: last3 });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
