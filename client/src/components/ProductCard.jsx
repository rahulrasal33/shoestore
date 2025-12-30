import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiEye } from 'react-icons/fi';

const ProductCard = ({ product }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="relative group bg-[#e1e3c8] rounded-xl shadow-md hover:shadow-lg transition-shadow duration-100 overflow-hidden border border-gray-900"
    >
      <div className="relative">
        <Link to={`/product/${product._id}`} className="block">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-56 object-cover transform group-hover:scale-105 transition-transform duration-300"
          />
        </Link>
        <div className="absolute top-3 right-3">
          <button className="bg-[#efefef] rounded-full p-2 shadow-md hover:bg-gray-100 transition-colors duration-200 opacity-0 group-hover:opacity-100">
            <FiEye className="text-gray-700" />
          </button>
        </div>
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start">
          <span className="bg-[#dbdbdb] text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
            {product.category}
          </span>
        </div>
        <h3 className="mt-3 text-lg font-bold text-gray-800 truncate">
          <Link to={`/product/${product._id}`} className="hover:text-blue-600 transition-colors duration-200">
            {product.name}
          </Link>
        </h3>
        <div className="mt-4 flex justify-between items-center">
          <p className="text-2xl font-extrabold text-gray-900">${product.price.toFixed(2)}</p>
          <Link
            to={`/product/${product._id}`}
            className="flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors duration-200"
          >
            <span>View Details</span>
            <FiArrowRight />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
