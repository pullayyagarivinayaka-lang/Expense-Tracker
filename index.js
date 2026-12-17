require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');

const { MONGO_URI = 'mongodb://127.0.0.1:27017/expense-tracker', PORT = 5000 } = process.env;
mongoose.connect(MONGO_URI)
  .then(() => app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`)))
  .catch((e) => { console.error('MongoDB connection failed:', e.message); process.exit(1); });
