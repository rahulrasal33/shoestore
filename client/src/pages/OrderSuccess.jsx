import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { ORDER_ENDPOINTS } from '../constants/api'; // Assuming you have an api.js

const OrderSuccess = () => {
  const { id: orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!orderId) {
        setError("No order ID provided.");
        setLoading(false);
        return;
      }
      setLoading(true);
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Please log in to view your order details.');
        setLoading(false);
        return;
      }
      try {
        const { data } = await axios.get(ORDER_ENDPOINTS.GET_ORDER_BY_ID(orderId), {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOrder(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch order details.');
        toast.error('Failed to fetch order details.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [orderId]);

  if (loading) return <div className="text-center text-lg mt-10">Loading order details...</div>;
  if (error) return <div className="text-center text-lg text-red-500 mt-10">Error: {error}</div>;
  if (!order) return <div className="text-center text-lg mt-10">Order not found.</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-lg text-center mt-10"
    >
      <svg
        className="mx-auto h-24 w-24 text-green-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M9 12l2 2l4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        ></path>
      </svg>
      <h1 className="text-4xl font-bold text-gray-800 mt-4 mb-3">Order Successful!</h1>
      <p className="text-xl text-gray-600 mb-6">
        Your order <span className="font-semibold">#{order._id}</span> has been placed successfully.
      </p>
      <p className="text-2xl font-semibold text-blue-600 mb-8">
        Thank you for your purchase! We appreciate your business and hope to see you again soon!
      </p>

      {/* Calculate dates */}
      {order && (
        <div className="text-left mb-8 p-4 border rounded-lg bg-gray-50">
          <h2 className="text-xl font-bold text-gray-800 mb-3">Order Summary</h2>
          <p className="mb-2">
            <strong>Order Date:</strong> {new Date(order.createdAt).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          <p className="mb-2">
            <strong>Estimated Shipping Date:</strong> {new Date(new Date(order.createdAt).setDate(new Date(order.createdAt).getDate() + 1)).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          <p className="mb-2">
            <strong>Estimated Delivery Date:</strong> {new Date(new Date(order.createdAt).setDate(new Date(order.createdAt).getDate() + 2)).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>

          <h3 className="text-xl font-bold text-gray-800 mb-2 mt-4">Shipping Address</h3>
          {order.shippingAddress ? (
            <>
              <p>{order.shippingAddress.fullName}</p>
              <p>{order.shippingAddress.address}, {order.shippingAddress.city}</p>
              <p>{order.shippingAddress.postalCode}, {order.shippingAddress.country}</p>
            </>
          ) : (
            <p>Shipping address not available.</p>
          )}
        </div>
      )}

      <div className="space-y-4">
        <Link
          to={`/orders/${order._id}`}
          className="inline-block bg-blue-600 text-white font-semibold py-3 px-6 rounded-md hover:bg-blue-700 transition duration-300 mr-4"
        >
          View Order Details
        </Link>
        <Link
          to="/"
          className="inline-block bg-gray-200 text-gray-800 font-semibold py-3 px-6 rounded-md hover:bg-gray-300 transition duration-300"
        >
          Continue Shopping
        </Link>
      </div>
    </motion.div>
  );
};

export default OrderSuccess;
