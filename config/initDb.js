const pool = require('./db');

const initDB = async () => {
  try {
    console.log('Initializing database...');

    await pool.query(`
      CREATE TABLE IF NOT EXISTS transactions (
        id SERIAL PRIMARY KEY,
        transaction_id VARCHAR(100) UNIQUE NOT NULL,
        reference_id VARCHAR(100),
        amount NUMERIC(10,2) NOT NULL,
        type VARCHAR(20) CHECK (type IN ('incoming','outgoing')),
        status VARCHAR(20) DEFAULT 'PENDING',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_transaction_id
      ON transactions(transaction_id);
    `);

    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_reference_id
      ON transactions(reference_id);
    `);

    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_type
      ON transactions(type);
    `);

    console.log('Database initialized successfully');
  } catch (err) {
    console.error('DB Init Error:', err);
    process.exit(1);
  }
};

module.exports = initDB;