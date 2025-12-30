import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { PRODUCT_ENDPOINTS, CART_ENDPOINTS } from '../constants/api'; // Assuming you have an api.js

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(PRODUCT_ENDPOINTS.GET_PRODUCT_BY_ID(id));
        setProduct(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        setLoading(false);
        toast.error('Failed to fetch product details.');
      }
    };
    fetchProduct();
  }, [id]);

  const addToCartHandler = async () => {
    if (!selectedSize) {
      toast.error('Please select a size.');
      return;
    }

    // This is a placeholder. In a real app, you'd send this to your backend's cart API.
    // For now, let's simulate adding to local storage.
    const token = localStorage.getItem('token'); // Assuming token is stored in local storage
    if (!token) {
        toast.error('Please log in to add items to cart.');
        navigate('/login');
        return;
    }

    try {
        await axios.post(CART_ENDPOINTS.ADD_ITEM_TO_CART,
            { productId: product._id, size: selectedSize, qty },
            { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.success('Item added to cart!');
        navigate('/cart');
    } catch (err) {
        toast.error(err.response?.data?.message || 'Failed to add item to cart.');
    }
  };

  if (loading) return <div className="text-center text-lg">Loading...</div>;
  if (error) return <div className="text-center text-lg text-red-500">Error: {error}</div>;
  if (!product) return <div className="text-center text-lg">Product not found.</div>;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg"
    >
      <div className="grid md:grid-cols-2 gap-8">
        <div className="flex flex-col items-center">
          <motion.img
            src={product.images[0]}
            alt={product.name}
            className="w-full max-h-96 object-cover rounded-lg shadow-md"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          />
          <div className="flex space-x-2 mt-4">
            {product.images.slice(1).map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${product.name} thumbnail ${index + 1}`}
                className="w-20 h-20 object-cover rounded-md cursor-pointer hover:opacity-75 transition-opacity duration-200"
              />
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">{product.name}</h1>
            <p className="text-xl text-gray-600 mb-4">{product.category}</p>
            <p className="text-gray-700 leading-relaxed mb-6">{product.description}</p>
            <div className="flex items-center justify-between border-t border-b py-4 mb-6">
              <span className="text-3xl font-extrabold text-blue-600">${product.price.toFixed(2)}</span>
              <div className="flex items-center space-x-4">
                <label htmlFor="size-select" className="text-lg font-medium text-gray-800">Size:</label>
                <select
                  id="size-select"
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Size</option>
                  {product.sizes.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <label htmlFor="qty-select" className="text-lg font-medium text-gray-800">Qty:</label>
                <select
                  id="qty-select"
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                  className="p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                >
                  {[...Array(product.countInStock).keys()].map((x) => (
                    <option key={x + 1} value={x + 1}>
                      {x + 1}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <p className="text-lg text-gray-700">
              Status: {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={addToCartHandler}
            disabled={product.countInStock === 0 || !selectedSize}
            className={`w-full py-3 mt-8 text-lg font-semibold rounded-md transition duration-300
              ${product.countInStock === 0 || !selectedSize
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
          >
            Add to Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductDetail;
