import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { ORDER_ENDPOINTS } from '../constants/api'; // Assuming you have an api.js

const OrderDetail = () => {
  const { id: orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Helper function to format dates, with fallback to current date
  const formatDisplayDate = (dateInput) => {
    console.log('formatDisplayDate - input:', dateInput);
    let date = new Date(dateInput);
    console.log('formatDisplayDate - new Date() result:', date, 'isValid:', !isNaN(date.getTime()));
    if (isNaN(date.getTime())) { // Check if date is invalid
      date = new Date(); // Fallback to current date
      console.log('formatDisplayDate - fallback to current date:', date);
    }
    return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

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
        const { data } = await axios.get(`${ORDER_ENDPOINTS.GET_ORDER_BY_ID}/${orderId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOrder(data);
        console.log('OrderDetail - fetched order object:', data); // Log the entire order object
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

  // Calculate dates based on order.createdAt or current date fallback
  const orderDateObj = new Date(order.createdAt);
  const validOrderDate = isNaN(orderDateObj.getTime()) ? new Date() : orderDateObj;

  const shippingDateObj = new Date(validOrderDate);
  shippingDateObj.setDate(validOrderDate.getDate() + 1); // 1 day after valid order date

  const deliveryDateObj = new Date(shippingDateObj);
  deliveryDateObj.setDate(shippingDateObj.getDate() + 1); // 1 day after shipping date

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10"
    >
      <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">Order Details</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Order Summary</h2>
          <p><strong>Order ID:</strong> {order._id}</p>
          <p><strong>Order Date:</strong> {formatDisplayDate(order.createdAt)}</p>
          <p><strong>Total Price:</strong> ${order.totalPrice.toFixed(2)}</p>
          <p>
            <strong>Payment Status:</strong>{' '}
            {order.isPaid ? (
              <span className="text-green-600">Paid on {formatDisplayDate(order.paidAt)}</span>
            ) : (
              <span className="text-red-600">Not Paid</span>
            )}
          </p>
          <p><strong>Shipping Address:</strong></p>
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
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Delivery Information</h2>
          <p><strong>Expected Shipping Date:</strong> {formatDisplayDate(shippingDateObj)}</p>
          <p><strong>Expected Delivery Date:</strong> {formatDisplayDate(deliveryDateObj)}</p>
          <p>
            <strong>Delivery Status:</strong>{' '}
            {/* Assuming order.isDelivered field will be added later */}
            <span className="text-yellow-600">Pending</span>
          </p>
          <h3 className="text-xl font-bold text-gray-800 mt-4 mb-2">Order Process:</h3>
          <ul className="list-disc list-inside space-y-1">
            <li>Order Placed: {formatDisplayDate(order.createdAt)}</li>
            <li>Shipped: {formatDisplayDate(shippingDateObj)} (Estimated)</li>
            <li>Out for Delivery: {formatDisplayDate(deliveryDateObj)} (Estimated)</li>
          </ul>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-gray-800 mb-3">Items in Order</h2>
      <div className="space-y-4">
        {order.orderItems && order.orderItems.length > 0 ? (
          order.orderItems.map((item) => (
            <div key={item._id} className="flex items-center space-x-4 border-b pb-4 last:border-b-0">
              <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-md" />
              <div>
                <Link to={`/product/${item.product}`} className="text-lg font-semibold hover:text-blue-600">
                  {item.name} ({item.size})
                </Link>
                <p className="text-gray-600">Qty: {item.qty}</p>
                <p className="text-gray-800 font-semibold">${item.price.toFixed(2)}</p>
              </div>
            </div>
          ))
        ) : (
          <p>No items found in this order.</p>
        )}
      </div>
      <div className="mt-8 text-center">
        <Link
          to="/orders"
          className="inline-block bg-gray-200 text-gray-800 font-semibold py-3 px-6 rounded-md hover:bg-gray-300 transition duration-300"
        >
          Back to All Orders
        </Link>
      </div>
    </motion.div>
  );
};

export default OrderDetail;
