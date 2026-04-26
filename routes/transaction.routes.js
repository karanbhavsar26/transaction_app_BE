const express = require('express');
const controller = require('../controllers/transaction.controller');

const router = express.Router();

router.post('/incoming', controller.createIncoming);
router.post('/outgoing', controller.createOutgoing);
router.get('/unmatched', controller.getUnmatched);

module.exports = router;