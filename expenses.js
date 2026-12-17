const router = require('express').Router();
const Expense = require('../models/Expense');
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

router.get('/', wrap(async (req, res) => {
  const filter = req.query.category ? { category: req.query.category } : {};
  res.json(await Expense.find(filter).sort({ date: -1 }));
}));

// Must be declared before '/:id'
router.get('/summary', wrap(async (req, res) => {
  const byCategory = await Expense.aggregate([
    { $group: { _id: '$category', total: { $sum: '$amount' }, count: { $sum: 1 } } },
    { $sort: { total: -1 } },
  ]);
  res.json({ total: byCategory.reduce((s, c) => s + c.total, 0), byCategory });
}));

router.post('/', wrap(async (req, res) => {
  const { title, amount, category, date } = req.body;
  res.status(201).json(await Expense.create({ title, amount, category, date }));
}));

router.put('/:id', wrap(async (req, res) => {
  const { title, amount, category, date } = req.body;
  const doc = await Expense.findByIdAndUpdate(req.params.id, { title, amount, category, date },
    { new: true, runValidators: true, omitUndefined: true });
  if (!doc) return res.status(404).json({ error: 'Expense not found' });
  res.json(doc);
}));

router.delete('/:id', wrap(async (req, res) => {
  const doc = await Expense.findByIdAndDelete(req.params.id);
  if (!doc) return res.status(404).json({ error: 'Expense not found' });
  res.status(204).end();
}));

module.exports = router;
