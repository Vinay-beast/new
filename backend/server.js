const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const pool = require('./config/database');
const app = require('./app');
const startOrderMaintenance = require('./jobs/orderMaintenance');

async function start() {
  await pool.query('SELECT 1');
  const port = process.env.PORT || 5000;
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
    startOrderMaintenance();
  });
}

start().catch(error => {
  console.error('Server startup failed:', error.message);
  process.exit(1);
});
