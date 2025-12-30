const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');

// @desc    Create a product
// @route   POST /api/admin/products
// @access  Private/Admin
const createProduct = asyncHandler(async (req, res) => {
  const { name, slug, description, category, images, price, sizes, countInStock } = req.body;

  const productExists = await Product.findOne({ slug });

  if (productExists) {
    res.status(400);
    throw new Error('Product with this slug already exists');
  }

  const product = new Product({
    name,
    slug,
    description,
    category,
    images,
    price,
    sizes,
    countInStock,
  });

  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
});

// @desc    Update a product
// @route   PUT /api/admin/products/:id
// @access  Private/Admin
const updateProduct = asyncHandler(async (req, res) => {
  const { name, slug, description, category, images, price, sizes, countInStock } = req.body;

  const product = await Product.findById(req.params.id);

  if (product) {
    // Check if slug is being changed and if new slug already exists
    if (slug && slug !== product.slug) {
      const slugExists = await Product.findOne({ slug });
      if (slugExists) {
        res.status(400);
        throw new Error('Product with this slug already exists');
      }
    }

    product.name = name || product.name;
    product.slug = slug || product.slug;
    product.description = description || product.description;
    product.category = category || product.category;
    product.images = images || product.images;
    product.price = price || product.price;
    product.sizes = sizes || product.sizes;
    product.countInStock = countInStock || product.countInStock;

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

// @desc    Delete a product
// @route   DELETE /api/admin/products/:id
// @access  Private/Admin
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    await product.deleteOne();
    res.json({ message: 'Product removed' });
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

module.exports = {
  createProduct,
  updateProduct,
  deleteProduct,
};
