const asyncHandler = require('express-async-handler');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

const getProductImage = (productName, originalImage) => {
  if (productName === 'New Balance 990v5') {
    return `/${productName}.avif`;
  }
  
  const missingImages = [
    'Mizuno Wave Rider 25',
    'Saucony Kinvara 12',
    'La Sportiva Bushido II',
  ];

  if (missingImages.includes(productName)) {
    return originalImage;
  }

  return `/${productName}.jpg`;
};

// @desc    Get user's cart
// @route   GET /api/cart
// @access  Private
const getCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate(
    'items.product',
    'name images price slug'
  );

  if (cart) {
    cart.items.forEach(item => {
        item.image = getProductImage(item.name, item.image);
    });
    res.json(cart);
  } else {
    res.json({ user: req.user._id, items: [] }); // Return an empty cart if not found
  }
});

// @desc    Add item to cart or update quantity/size
// @route   POST /api/cart
// @access  Private
const addItemToCart = asyncHandler(async (req, res) => {
  const { productId, size, qty } = req.body;

  const product = await Product.findById(productId);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  if (!product.sizes.includes(size)) {
    res.status(400);
    throw new Error('Invalid size for this product');
  }

  let cart = await Cart.findOne({ user: req.user._id });

  if (cart) {
    // Cart exists for user
    const itemIndex = cart.items.findIndex(
      (item) => item.product.toString() === productId && item.size === size
    );

    if (itemIndex > -1) {
      // Product exists in cart, update quantity
      let item = cart.items[itemIndex];
      item.qty = qty; // Directly set quantity as per frontend request
      cart.items[itemIndex] = item;
    } else {
      // Product does not exist in cart, add new item
      cart.items.push({
        product: productId,
        size,
        qty,
        price: product.price,
        name: product.name,
        image: getProductImage(product.name, product.images[0]), // Assuming first image is primary
      });
    }
    await cart.save();
    res.status(200).json(cart);
  } else {
    // No cart for user, create new cart
    const newCart = await Cart.create({
      user: req.user._id,
      items: [
        {
          product: productId,
          size,
          qty,
          price: product.price,
          name: product.name,
          image: getProductImage(product.name, product.images[0]),
        },
      ],
    });
    res.status(201).json(newCart);
  }
});

// @desc    Remove item from cart
// @route   DELETE /api/cart/:productId/:size
// @access  Private
const removeItemFromCart = asyncHandler(async (req, res) => {
  const { productId, size } = req.params;

  let cart = await Cart.findOne({ user: req.user._id });

  if (cart) {
    console.log('Backend: Cart before filtering:', cart.items.map(item => ({ product: item.product.toString(), size: item.size, qty: item.qty })));

    const initialItemCount = cart.items.length;
    cart.items = cart.items.filter(
      (item) => !(item.product.toString() === productId && item.size === size)
    );
    const finalItemCount = cart.items.length;

    console.log('Backend: Cart after filtering (before save):', cart.items.map(item => ({ product: item.product.toString(), size: item.size, qty: item.qty })));
    console.log(`Backend: Item removed? ${initialItemCount !== finalItemCount}`);

    await cart.save();
    console.log('Backend: Cart after save (returned to client):', cart.items.map(item => ({ product: item.product.toString(), size: item.size, qty: item.qty })));
    res.json(cart);
  } else {
    res.status(404);
    throw new Error('Cart not found');
  }
});

// @desc    Clear user's cart
// @route   DELETE /api/cart
// @access  Private
const clearCart = asyncHandler(async (req, res) => {
  await Cart.deleteOne({ user: req.user._id });
  res.json({ message: 'Cart cleared successfully' });
});


module.exports = {
  getCart,
  addItemToCart,
  removeItemFromCart,
  clearCart,
};
