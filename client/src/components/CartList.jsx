import React from 'react';
import { motion } from 'framer-motion';
import { FaTrash, FaPlusSquare, FaMinusSquare } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const CartList = ({ cartItems, onRemoveFromCart, onUpdateCartQty }) => {
  if (cartItems.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-10"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
        <Link to="/" className="text-blue-600 hover:underline">
          Go shopping
        </Link>
      </motion.div>
    );
  }

  return (
    <div className="space-y-4">
      {cartItems.map((item) => (
        <motion.div
          key={`${item.product._id}-${item.size}`}
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center p-4 rounded-lg bg-[#FAEBD7] shadow-md transition-all duration-300 ease-in-out hover:shadow-lg hover:scale-[1.01] hover:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2"
        >
          <img
            src={`/${encodeURIComponent(item.image.substring(1))}`}
            alt={item.name}
            className="w-20 h-20 object-cover rounded-md mr-4"
          />
          <div className="flex-1">
            <Link to={`/product/${item.product}`} className="text-lg font-semibold text-[#2B2B2B] hover:text-blue-600">
              {item.name}
            </Link>
            <p className="text-gray-600 text-sm">Size: {item.size}</p>
            <p className="text-[#2B2B2B] font-bold">${item.price.toFixed(2)}</p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => onUpdateCartQty(item.product, item.size, item.qty - 1)}
              disabled={item.qty === 1}
              className="text-gray-600 hover:text-blue-600 disabled:opacity-50"
            >
              <FaMinusSquare className="text-xl" />
            </button>
            <span className="text-lg font-medium">{item.qty}</span>
            <button
              onClick={() => onUpdateCartQty(item.product, item.size, item.qty + 1)}
              className="text-gray-600 hover:text-blue-600"
            >
              <FaPlusSquare className="text-xl" />
            </button>
            <button
              onClick={() => onRemoveFromCart(item.product, item.size)}
              className="text-red-500 hover:text-red-700 ml-4"
            >
              <FaTrash className="text-xl" />
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default CartList;
