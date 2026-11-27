const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const pool = require('./config/database');
const app = require('./app');
const startOrderMaintenance = require('./jobs/orderMaintenance');

pool.query('SELECT 1')
  .then(() => console.log('Database connected'))
  .catch(error => {
    console.error('Database connection failed:', error.message);
    process.exit(1);
  });

const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
  startOrderMaintenance();
});
