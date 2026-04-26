const service = require('../services/transaction.service');
const { validateIncoming, validateOutgoing } = require('../utils/validate');
const AppError = require('../utils/AppError');

exports.createIncoming = async (req, res, next) => {
  try {
    validateIncoming(req.body);

    const { transaction_id, amount, reference_id } = req.body;

    const data = await service.createIncoming({
      transaction_id,
      amount,
      reference_id,
    });

    if (!data) {
      return res.status(200).json({
        success: true,
        message: 'Duplicate ignored (idempotent)',
      });
    }

    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

exports.createOutgoing = async (req, res, next) => {
  try {
    validateOutgoing(req.body);

    const { transaction_id, amount } = req.body;

    const data = await service.createOutgoing({
      transaction_id,
      amount,
    });

    if (!data) {
      throw new AppError('Duplicate transaction_id', 409, 'DUPLICATE');
    }

    res.status(201).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

exports.getUnmatched = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const offset = (page - 1) * limit;

    const { data, total } = await service.getUnmatched(limit, offset);

    res.json({
      success: true,
      data,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (err) {
    next(err);
  }
};