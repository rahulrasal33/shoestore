const express = require('express');
const router = express.Router();
const { getStripePublishableKey } = require('../controllers/configController');

router.route('/stripe').get(getStripePublishableKey);

module.exports = router;
