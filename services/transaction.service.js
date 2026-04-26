const pool = require('../config/db');

const createIncoming = async ({ transaction_id, amount, reference_id }) => {
  const query = `
    INSERT INTO transactions (transaction_id, amount, reference_id, type)
    VALUES ($1, $2, $3, 'incoming')
    ON CONFLICT (transaction_id) DO NOTHING
    RETURNING *;
  `;

  const values = [transaction_id, amount, reference_id];

  const result = await pool.query(query, values);

  return result.rows[0] || null;
};

const createOutgoing = async ({ transaction_id, amount }) => {
  const query = `
    INSERT INTO transactions (transaction_id, amount, type)
    VALUES ($1, $2, 'outgoing')
    ON CONFLICT (transaction_id) DO NOTHING
    RETURNING *;
  `;

  const result = await pool.query(query, [transaction_id, amount]);

  return result.rows[0] || null;
};

const getUnmatched = async (limit, offset) => {
  const dataQuery = `
    SELECT i.*
    FROM transactions i
    LEFT JOIN transactions o
      ON i.reference_id = o.transaction_id
      AND o.type = 'outgoing'
    WHERE i.type = 'incoming'
      AND i.reference_id IS NOT NULL
      AND o.id IS NULL
    ORDER BY i.created_at DESC
    LIMIT $1 OFFSET $2;
  `;

  const countQuery = `
    SELECT COUNT(*) AS total
    FROM transactions i
    LEFT JOIN transactions o
      ON i.reference_id = o.transaction_id
      AND o.type = 'outgoing'
    WHERE i.type = 'incoming'
      AND i.reference_id IS NOT NULL
      AND o.id IS NULL;
  `;

  const [dataRes, countRes] = await Promise.all([
    pool.query(dataQuery, [limit, offset]),
    pool.query(countQuery),
  ]);

  return {
    data: dataRes.rows,
    total: parseInt(countRes.rows[0].total),
  };
};

module.exports = {
  createIncoming,
  createOutgoing,
  getUnmatched,
};