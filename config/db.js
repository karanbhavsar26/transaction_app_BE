const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.PSQL_DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

module.exports = pool;