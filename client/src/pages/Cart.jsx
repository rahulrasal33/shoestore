import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import CartList from '../components/CartList';
import { CART_ENDPOINTS } from '../constants/api';

const Cart = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCart = async () => {
    setLoading(true);
    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      return; // User not logged in, cart will be empty or handled by client-side storage
    }
    try {
      const { data } = await axios.get(CART_ENDPOINTS.GET_CART, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCart(data);
      console.log('Fetched cart after delete/update:', data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch cart.');
      toast.error('Failed to fetch cart.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateCartHandler = async (productId, size, qty) => {
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error('Please log in to update cart.');
      navigate('/login');
      return;
    }
    try {
      // API call to update item in cart
      await axios.post(
        CART_ENDPOINTS.ADD_ITEM_TO_CART,
        { productId, size, qty },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success('Cart updated!');
      fetchCart(); // Re-fetch cart to get latest state
      window.dispatchEvent(new Event('cartUpdated')); // Dispatch event for Navbar
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update cart.');
    }
  };

  const removeFromCartHandler = async (productId, size) => {
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error('Please log in to remove items from cart.');
      navigate('/login');
      return;
    }
    try {
      await axios.delete(CART_ENDPOINTS.REMOVE_ITEM_FROM_CART(productId, size), {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success('Item removed from cart!');
      fetchCart(); // Re-fetch cart to get latest state
      window.dispatchEvent(new Event('cartUpdated')); // Dispatch event for Navbar
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to remove item from cart.');
    }
  };

  const checkoutHandler = () => {
    if (cart.items.length === 0) {
      toast.error('Your cart is empty. Add some products to checkout.');
      return;
    }
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error('Please log in to proceed to checkout.');
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  const calculateTotalPrice = () => {
    return cart.items.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2);
  };

  if (loading) return <div className="text-center text-lg">Loading cart...</div>;
  if (error) return <div className="text-center text-lg text-red-500">Error: {error}</div>;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-6xl mx-auto p-6 rounded-lg bg-[#FAEBD7]"
    >
      <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">Your Shopping Cart</h1>

      <CartList
        cartItems={cart.items}
        onRemoveFromCart={removeFromCartHandler}
        onUpdateCartQty={updateCartHandler}
      />

      {cart.items.length > 0 && (
        <div className="mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 md:mb-0">
            Subtotal ({cart.items.reduce((acc, item) => acc + item.qty, 0)} items): $
            {calculateTotalPrice()}
          </h2>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={checkoutHandler}
            className="bg-blue-600 text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-blue-700 transition duration-300"
          >
            Proceed To Checkout
          </motion.button>
        </div>
      )}
    </motion.div>
  );
};

export default Cart;
