const AppError = require('./AppError');

const validateIncoming = ({ transaction_id, amount }) => {
  if (!transaction_id || typeof transaction_id !== 'string') {
    throw new AppError('transaction_id must be a string', 400, 'VALIDATION_ERROR');
  }

  if (typeof amount !== 'number' || amount <= 0) {
    throw new AppError('amount must be a positive number', 400, 'VALIDATION_ERROR');
  }
};

const validateOutgoing = ({ transaction_id, amount }) => {
  if (!transaction_id || typeof transaction_id !== 'string') {
    throw new AppError('transaction_id must be a string', 400, 'VALIDATION_ERROR');
  }

  if (typeof amount !== 'number' || amount <= 0) {
    throw new AppError('amount must be a positive number', 400, 'VALIDATION_ERROR');
  }
};

module.exports = {
  validateIncoming,
  validateOutgoing,
};