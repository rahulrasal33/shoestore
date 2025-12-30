import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaShoppingCart, FaUser } from 'react-icons/fa';
import axios from 'axios'; // Import axios
import { CART_ENDPOINTS } from '../constants/api'; // Import cart endpoints

const Navbar = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [user, setUser] = useState(null);
  const [cartCount, setCartCount] = useState(0); // State for cart count

  useEffect(() => {
    const fetchUserInfo = () => {
      const userInfo = localStorage.getItem('userInfo');
      if (userInfo) {
        setUser(JSON.parse(userInfo));
      } else {
        setUser(null);
      }
    };
    fetchUserInfo();

    // Event listener for cart updates
    window.addEventListener('cartUpdated', fetchCartCount);

    return () => {
      window.removeEventListener('cartUpdated', fetchCartCount);
    };
  }, []);

  useEffect(() => {
    fetchCartCount();
  }, [user]); // Re-fetch cart count when user logs in/out


  const fetchCartCount = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setCartCount(0);
      return;
    }
    try {
      const { data } = await axios.get(CART_ENDPOINTS.GET_CART, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const totalQty = data.items.reduce((acc, item) => acc + item.qty, 0);
      setCartCount(totalQty);
    } catch (error) {
      console.error('Failed to fetch cart count:', error);
      setCartCount(0);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userInfo');
    localStorage.removeItem('userEmail');
    setUser(null);
    setCartCount(0); // Clear cart count on logout
    navigate('/login');
    window.dispatchEvent(new Event('cartUpdated')); // Notify other components of cart change
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/?search=${searchTerm.trim()}`);
      setSearchTerm('');
    } else {
      navigate('/');
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 120 }}
      className="bg-[#323131] p-4 shadow-md"
    >
      <div className="container mx-auto flex justify-between items-center">
        {/* Left Section: Logo */}
        <Link to="/" className="text-white text-2xl font-bold hover:text-gray-300 min-w-max">
          ShoeStore
        </Link>

        {/* Center Section: Search Bar */}
        <div className="flex-grow flex justify-center mx-4">
          <form onSubmit={handleSearch} className="flex items-center w-full">
            <input
              type="text"
              placeholder="Search products..."
              className="px-4 py-2 text-base rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-r-md hover:bg-blue-700 transition duration-200 text-base"
            >
              Search
            </button>
          </form>
        </div>

        {/* Right Section: Cart and User/Auth */}
        <div className="flex items-center space-x-6 min-w-max">
          <Link to="/cart" className="text-white hover:text-gray-300 relative">
            <FaShoppingCart className="text-xl" />
            {cartCount > 0 && ( // Conditionally render cart count badge
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="relative group">
              <button className="text-white flex items-center hover:text-gray-300 focus:outline-none">
                <FaUser className="mr-1" /> {user.name}
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-20 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200">
                <Link to="/profile" className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                  My Profile
                </Link>
                <Link to="/orders" className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                  My Orders
                </Link>
                {user.isAdmin && (
                  <Link to="/admin/products" className="block px-4 py-2 text-gray-800 hover:bg-gray-100">
                    Manage Products
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 text-gray-800 hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <>
              <Link to="/login" className="text-white hover:text-gray-300">
                Login
              </Link>
              <Link to="/register" className="text-white hover:text-gray-300">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
