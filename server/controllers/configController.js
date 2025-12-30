const asyncHandler = require('express-async-handler');

// @desc    Get Stripe publishable key
// @route   GET /api/config/stripe
// @access  Public
const getStripePublishableKey = asyncHandler(async (req, res) => {
  console.log('STRIPE_PUBLISHABLE_KEY:', process.env.STRIPE_PUBLISHABLE_KEY);
  res.send({ publishableKey: process.env.STRIPE_PUBLISHABLE_KEY });
});

module.exports = { getStripePublishableKey };
