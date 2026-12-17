const router = require('express').Router();
const c = require('../controllers/expenseController');

// Wraps async handlers so rejected promises reach the central error handler
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

router.get('/', wrap(c.list));
router.get('/summary', wrap(c.summary)); // must be declared before '/:id'
router.post('/', wrap(c.create));
router.put('/:id', wrap(c.update));
router.delete('/:id', wrap(c.remove));

module.exports = router;
