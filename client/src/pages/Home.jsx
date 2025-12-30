import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { PRODUCT_ENDPOINTS } from '../constants/api';
import heroImage from '/hero-banner.jpg'; // Ensure hero-banner.jpg is in the public folder
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import Spline from '@splinetool/react-spline'; // Import Spline

const Home = () => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const location = useLocation();
  const navigate = useNavigate();
  const query = new URLSearchParams(location.search);
  const pageFromQuery = parseInt(query.get('page')) || 1;
  const searchTermFromQuery = query.get('search') || '';

  useEffect(() => {
    setPage(pageFromQuery);
  }, [pageFromQuery]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`${PRODUCT_ENDPOINTS.GET_ALL_PRODUCTS}?page=${page}&limit=8&search=${searchTermFromQuery}`);
        setProducts(data.products);
        setPages(data.pages);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchProducts();
    navigate(`/?page=${page}${searchTermFromQuery ? `&search=${searchTermFromQuery}` : ''}`);
  }, [page, navigate, searchTermFromQuery]);

  const handlePageChange = (newPage) => {
    if (newPage > 0 && newPage <= pages) {
      setPage(newPage);
    }
  };

  // Workaround to remove Spline watermark
  useEffect(() => {
    console.log("Spline Workaround: Starting interval to remove logo.");
    const interval = setInterval(() => {
      const viewer = document.querySelector('spline-viewer');
      if (viewer) {
        console.log("Spline Workaround: spline-viewer found.");
        if (viewer.shadowRoot) {
          console.log("Spline Workaround: shadowRoot found.");
          const logo = viewer.shadowRoot.querySelector('#logo');
          if (logo) {
            logo.remove();
            console.log("Spline Workaround: #logo element found and removed!");
            clearInterval(interval);
          } else {
            console.log("Spline Workaround: #logo element NOT found in shadowRoot.");
          }
        } else {
          console.log("Spline Workaround: shadowRoot NOT found for spline-viewer.");
        }
      } else {
        console.log("Spline Workaround: spline-viewer NOT found yet.");
      }
    }, 500); // Check every 500ms

    return () => {
      clearInterval(interval);
      console.log("Spline Workaround: Interval cleared on unmount.");
    };
  }, []); // Run once on mount

  if (error) return <div className="flex justify-center items-center h-screen"><div className="text-2xl font-semibold text-red-500">Error: {error}</div></div>;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gray-50"
    >
      {/* Hero Section */}
      <div
        className="relative w-full h-[500px] bg-cover bg-center rounded-b-3xl shadow-xl overflow-hidden flex items-center justify-between p-12" // Added flex classes
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div> {/* Overlay */}
        
        {/* Text Content - Left Side */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="max-w-lg z-10" // Ensure text is above overlay
        >
          <h1 className="text-6xl font-extrabold text-white mb-4" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.6)' }}>
            Find Your Perfect Pair
          </h1>
          <p className="text-xl text-gray-100 mb-8">
            Explore our curated collection of premium footwear.
          </p>
          <Link
            to="/products"
            className="bg-white text-gray-900 px-10 py-4 rounded-full text-lg font-bold hover:bg-gray-200 transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Shop Collection
          </Link>
        </motion.div>

        {/* Spline Component - Right Side */}
                    <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="w-2/3 h-full z-10 flex justify-center items-center" // Increased width to w-2/3
                    >
                        <Spline scene="https://prod.spline.design/nRRkTCCdAMmqi722/scene.splinecode" />
                    </motion.div>      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">Featured Products</h2>
        {loading ? (
          <div className="flex justify-center items-center h-96"><div className="text-2xl font-semibold text-gray-700">Loading...</div></div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
            {/* Pagination */}
            <div className="flex justify-center items-center mt-16">
              <button
                onClick={() => handlePageChange(page - 1)}
                disabled={page === 1}
                className="flex items-center justify-center w-10 h-10 bg-white rounded-full shadow-md hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FiChevronLeft className="w-6 h-6 text-gray-600" />
              </button>
              <span className="text-lg font-semibold mx-4 text-gray-700">
                Page {page} of {pages}
              </span>
              <button
                onClick={() => handlePageChange(page + 1)}
                disabled={page === pages}
                className="flex items-center justify-center w-10 h-10 bg-white rounded-full shadow-md hover:bg-gray-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FiChevronRight className="w-6 h-6 text-gray-600" />
              </button>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default Home;
