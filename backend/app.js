const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const morgan = require('morgan');
const compression = require('compression');

const pool = require('./config/database');

const admin = require('firebase-admin');

const serviceAccount = JSON.parse(process.env.GOOGLE_CREDENTIALS);

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});

const app = express();

app.use(compression());
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

app.use(cors(require('./config/cors')));

app.use(express.json({ limit: '10mb' }));
app.use(morgan('dev'));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/api/health', async (req, res) => {
  try {
    const [r] = await pool.query('SELECT 1 AS ok');
    res.json({ status: 'ok', db: !!(r && r.length), timestamp: new Date().toISOString() });
  } catch (e) {
    res.status(500).json({ status: 'down', message: e.message });
  }
});

app.use('/api/users/addresses', require('./routes/addresses'));

app.use('/api/auth',              require('./routes/auth'));
app.use('/api/users',             require('./routes/users'));
app.use('/api/books',             require('./routes/books'));
app.use('/api/book-content',      require('./routes/bookContent'));
app.use('/api/secure-reader',     require('./routes/secureReader'));
app.use('/api/orders',            require('./routes/orders'));
app.use('/api/payments',          require('./routes/payments'));
app.use('/api/gifts',             require('./routes/gifts'));
app.use('/api/library',           require('./routes/library'));
app.use('/api/wishlist',          require('./routes/wishlist'));
app.use('/api/reviews',           require('./routes/reviews'));
app.use('/api/admin',             require('./routes/admin'));
app.use('/api/google-books',      require('./routes/googleBooks'));
app.use('/api/recommendations',   require('./routes/recommendations'));
app.use('/api/reading-progress',  require('./routes/readingProgress'));
app.use('/api/summaries',         require('./routes/summaries'));

app.use('/api/book-search',       require('./routes/bookSearch'));
app.use('/api/indexing',          require('./routes/indexing'));

app.use('/api/shopping-agent',    require('./routes/shoppingAgent'));

app.use('/api/resolution-agent',  require('./routes/resolutionAgent'));

app.use((req, res, next) => {
  res.status(404).json({ message: 'Not found' });
});

app.use((err, req, res, next) => {
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON body' });
  }
  return next(err);
});
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  const status = err.status || 500;
  res.status(status).json({ message: err.message || 'Something went wrong!' });
});

module.exports = app;
