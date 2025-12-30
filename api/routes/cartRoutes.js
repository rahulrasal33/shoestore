const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getCart,
  addItemToCart,
  removeItemFromCart,
  clearCart
} = require('../controllers/cartController');

router.route('/')
  .get(protect, getCart)
  .post(protect, addItemToCart)
  .delete(protect, clearCart); // To clear the entire cart

router.route('/:productId/:size')
  .delete(protect, removeItemFromCart); // To remove a specific item from cart

module.exports = router;
