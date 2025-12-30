import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import OTPLogin from './pages/OTPLogin';
import Register from './pages/Register';
import Profile from './pages/Profile';
import Orders from './pages/Orders';
import OrderSuccess from './pages/OrderSuccess';
import OrderDetail from './components/OrderDetail';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { useState, useEffect } from 'react';
import axios from 'axios';


const App = () => {
  const [stripePromise, setStripePromise] = useState(null);

  useEffect(() => {
    // Fetch publishable key from backend
    const fetchStripePublishableKey = async () => {
      try {
        // This endpoint should be public or handle authentication if needed
        // For simplicity, we're assuming it's public for fetching the key
        const { data } = await axios.get('/api/config/stripe');
        setStripePromise(loadStripe(data.publishableKey));
      } catch (error) {
        console.error('Failed to load Stripe Publishable Key:', error);
      }
    };
    fetchStripePublishableKey();
  }, []);

  return (
    <>
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={
            stripePromise ? (
              <Elements stripe={stripePromise}>
                <Checkout />
              </Elements>
            ) : (
              <div className="text-center text-lg">Loading payment gateway...</div>
            )
          } />
          <Route path="/login" element={<Login />} />
          <Route path="/otp-login" element={<OTPLogin />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/orders/:id" element={<OrderDetail />} />
          <Route path="/order-success/:id" element={<OrderSuccess />} />
        </Routes>
      </main>
    </>
  );
};

export default App;
