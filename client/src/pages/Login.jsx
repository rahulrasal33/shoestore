import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import { AUTH_ENDPOINTS } from '../constants/api'; // Assuming you have an api.js

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.post(AUTH_ENDPOINTS.LOGIN, { email, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('userInfo', JSON.stringify(data));
      localStorage.setItem('userEmail', data.email); // Store email for Stripe billing
      toast.success('Logged in successfully!');
      navigate('/'); // Redirect to home or dashboard
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-md mx-auto p-6 bg-white shadow-lg rounded-lg mt-10"
    >
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Login</h1>
      <form onSubmit={submitHandler} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={loading}
          className={`w-full py-3 text-lg font-semibold rounded-md transition duration-300
            ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
        >
          {loading ? 'Logging In...' : 'Login'}
        </motion.button>
      </form>
      <div className="mt-6 text-center">
        <p className="text-gray-600">
          New Customer?{' '}
          <Link to="/register" className="text-blue-600 hover:underline">
            Register Here
          </Link>
        </p>
        <p className="text-gray-600 mt-2">
          Or{' '}
          <Link to="/otp-login" className="text-blue-600 hover:underline">
            Login with OTP
          </Link>
        </p>
      </div>
    </motion.div>
  );
};

export default Login;
