const asyncHandler = require('express-async-handler');
const Order = require('../models/Order');
const Product = require('../models/Product');
const Cart = require('../models/Cart');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const { sendOrderConfirmationEmail } = require('../utils/email');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const addOrderItems = asyncHandler(async (req, res) => {
  const {
    orderItems,
    shippingAddress,
    paymentMethod,
    totalPrice,
    paymentResult,
  } = req.body;

  if (orderItems && orderItems.length === 0) {
    res.status(400);
    throw new Error('No order items');
  } else {
    const order = new Order({
      user: req.user._id,
      orderItems,
      shippingAddress,
      paymentMethod,
      totalPrice,
      paymentResult,
      isPaid: paymentMethod === 'Stripe' ? true : false,
      paidAt: paymentMethod === 'Stripe' ? new Date() : undefined,
    });

    const createdOrder = await order.save();

    // After order is created, clear the user's cart
    await Cart.deleteOne({ user: req.user._id });

    // Send order confirmation email
    // Populate user details for the email template
    const orderWithUser = await createdOrder.populate('user', 'name email');
    await sendOrderConfirmationEmail(orderWithUser);
    
    res.status(201).json(createdOrder);
  }
});

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = asyncHandler(async (req, res) => {
  console.log('Attempting to fetch order with ID:', req.params.id);
  console.log('User making request:', req.user._id, 'isAdmin:', req.user.isAdmin);

  const order = await Order.findById(req.params.id).populate(
    'user',
    'name email'
  );

  if (order) {
    console.log('Order found:', order._id);
    // Only allow the user who placed the order or an admin to view it
    if (order.user._id.toString() === req.user._id.toString() || req.user.isAdmin) {
      console.log('Authorization successful for order:', order._id);
      res.json(order);
    } else {
      console.log('Authorization failed for order:', order._id, 'User ID:', req.user._id);
      res.status(401);
      throw new Error('Not authorized to view this order');
    }
  } else {
    console.log('Order not found with ID:', req.params.id);
    res.status(404);
    throw new Error('Order not found');
  }
});

// @desc    Update order to paid
// @route   PUT /api/orders/:id/pay
// @access  Private
const updateOrderToPaid = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (order) {
    order.isPaid = true;
    order.paidAt = Date.now();
    order.paymentResult = {
      id: req.body.id,
      status: req.body.status,
      update_time: req.body.update_time,
      email_address: req.body.email_address,
    };

    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } else {
    res.status(404);
    throw new Error('Order not found');
  }
});

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id });
  res.json(orders);
});

// @desc    Process Stripe payment and return client secret
// @route   POST /api/orders/create-payment-intent
// @access  Private
const createPaymentIntent = asyncHandler(async (req, res) => {
  const { amount } = req.body;

  if (!amount || amount <= 0) {
    res.status(400);
    throw new Error('Amount is required and must be greater than zero.');
  }

  try {
    // Create a PaymentIntent with the order amount and currency
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100, // Stripe expects amount in cents
      currency: 'usd',
      // In the latest version of the API, specifying the `automatic_payment_methods` parameter is preferred.
      automatic_payment_methods: {
        enabled: true,
      },
    });

    res.send({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    console.error('Error creating payment intent:', error);
    res.status(500);
    throw new Error(`Error creating payment intent: ${error.message}`);
  }
});


module.exports = {
  addOrderItems,
  getOrderById,
  updateOrderToPaid,
  getMyOrders,
  createPaymentIntent,
};
