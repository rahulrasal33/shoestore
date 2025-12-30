const express = require('express');
const router = express.Router();
const { getProducts, getProductById, getRelatedProducts } = require('../controllers/productController');

// Specific routes should come before dynamic ones
router.get('/:id/related', getRelatedProducts);

router.get('/', getProducts);
router.get('/:id', getProductById);


module.exports = router;

