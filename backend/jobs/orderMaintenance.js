const pool = require('../config/database');

function startOrderMaintenance() {
  return setInterval(async () => {
    try {
      await pool.query(
        "UPDATE orders SET status='Delivered' WHERE status='Pending' AND delivery_eta IS NOT NULL AND delivery_eta <= NOW()"
      );
      await pool.query(
        "UPDATE orders SET status='Completed' WHERE mode='rent' AND rental_end IS NOT NULL AND rental_end <= NOW() AND status!='Completed'"
      );
    } catch (err) {
      console.error('Auto-update job failed:', err.message);
    }
  }, 60 * 1000);
}

module.exports = startOrderMaintenance;
