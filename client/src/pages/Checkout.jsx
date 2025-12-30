import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import CheckoutForm from '../components/CheckoutForm';
import { CART_ENDPOINTS } from '../constants/api'; // Assuming you have an api.js

const Checkout = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState({ items: [] });
  const [loadingCart, setLoadingCart] = useState(true);
  const [errorCart, setErrorCart] = useState(null);
  const [shippingAddress, setShippingAddress] = useState({
    fullName: '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
  });

  const fetchCart = async () => {
    setLoadingCart(true);
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error('Please log in to proceed to checkout.');
      navigate('/login');
      return;
    }
    try {
      const { data } = await axios.get(CART_ENDPOINTS.GET_CART, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCart(data);
      if (data.items.length === 0) {
        toast('Your cart is empty!', { icon: 'ℹ️' });
        navigate('/cart');
      }
    } catch (err) {
      setErrorCart(err.response?.data?.message || 'Failed to load cart for checkout.');
      toast.error('Failed to load cart for checkout.');
    } finally {
      setLoadingCart(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const calculateTotalPrice = () => {
    return cart.items.reduce((acc, item) => acc + item.qty * item.price, 0);
  };

  const handleShippingChange = (e) => {
    setShippingAddress({ ...shippingAddress, [e.target.name]: e.target.value });
  };

  if (loadingCart) return <div className="text-center text-lg">Loading cart for checkout...</div>;
  if (errorCart) return <div className="text-center text-lg text-red-500">Error: {errorCart}</div>;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg"
    >
      <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">Checkout</h1>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Shipping Address Form */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Shipping Address</h2>
          <form className="space-y-4">
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Full Name</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={shippingAddress.fullName}
                onChange={handleShippingChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            <div>
              <label htmlFor="address" className="block text-sm font-medium text-gray-700">Address</label>
              <input
                type="text"
                id="address"
                name="address"
                value={shippingAddress.address}
                onChange={handleShippingChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="city" className="block text-sm font-medium text-gray-700">City</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={shippingAddress.city}
                  onChange={handleShippingChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              <div>
                <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700">Postal Code</label>
                <input
                  type="text"
                  id="postalCode"
                  name="postalCode"
                  value={shippingAddress.postalCode}
                  onChange={handleShippingChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              <div>
                <label htmlFor="country" className="block text-sm font-medium text-gray-700">Country</label>
                <input
                  type="text"
                  id="country"
                  name="country"
                  value={shippingAddress.country}
                  onChange={handleShippingChange}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
            </div>
          </form>
        </div>

        {/* Order Summary & Payment */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
          <div className="bg-gray-50 p-4 rounded-md mb-6">
            {cart.items.map((item) => (
              <div key={`${item.product._id}-${item.size}`} className="flex justify-between py-2 border-b border-gray-200 last:border-b-0">
                <span>{item.name} ({item.size}) x {item.qty}</span>
                <span>${(item.price * item.qty).toFixed(2)}</span>
              </div>
            ))}
            <div className="flex justify-between pt-4 text-xl font-bold">
              <span>Total:</span>
              <span>${calculateTotalPrice().toFixed(2)}</span>
            </div>
          </div>
          <CheckoutForm
            totalPrice={calculateTotalPrice()}
            shippingAddress={shippingAddress}
            cartItems={cart.items}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Checkout;
