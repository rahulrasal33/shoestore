import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import OrderList from '../components/OrderList'; // Corrected import path

// Assuming user info is in localStorage, no direct API for profile update yet
import { ORDER_ENDPOINTS } from '../constants/api'; // Import ORDER_ENDPOINTS

const Profile = () => {
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [errorOrders, setErrorOrders] = useState(null);

  useEffect(() => {
    const fetchUserInfo = () => {
      const storedUserInfo = localStorage.getItem('userInfo');
      if (storedUserInfo) {
        setUserInfo(JSON.parse(storedUserInfo));
      } else {
        toast.error('Please log in to view your profile.');
        navigate('/login');
      }
      setLoading(false);
    };
    fetchUserInfo();
  }, [navigate]);

  useEffect(() => {
    const fetchMyOrders = async () => {
      try {
        setLoadingOrders(true);
        const config = {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        };
        const { data } = await axios.get(ORDER_ENDPOINTS.GET_MY_ORDERS, config);
        setOrders(data);
        setLoadingOrders(false);
      } catch (err) {
        setErrorOrders(err.response?.data?.message || err.message);
        setLoadingOrders(false);
      }
    };

    if (userInfo) { // Only fetch orders if userInfo is available
      fetchMyOrders();
    }
  }, [userInfo]); // Refetch orders if userInfo changes

  if (loading) return <div className="text-center text-lg">Loading profile...</div>;
  if (error) return <div className="text-center text-lg text-red-500">Error: {error}</div>;
  if (!userInfo) return null; // Should navigate to login if no user info

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10" // Increased max-width
    >
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">User Profile</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6"> {/* Added grid for layout */}
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">Personal Information</h2>
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <p className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-gray-50">{userInfo.name}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email Address</label>
            <p className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-gray-50">{userInfo.email}</p>
          </div>
          {userInfo.phone && ( // Conditionally display phone if available
            <div>
              <label className="block text-sm font-medium text-gray-700">Phone Number</label>
              <p className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-gray-50">{userInfo.phone}</p>
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-gray-700">Admin Status</label>
            <p className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-gray-50">{userInfo.isAdmin ? 'Yes' : 'No'}</p>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">My Orders</h2>
          {loadingOrders ? (
            <div className="text-center text-lg">Loading orders...</div>
          ) : errorOrders ? (
            <div className="text-center text-lg text-red-500">Error: {errorOrders}</div>
          ) : (
            <OrderList orders={orders} />
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Profile;
