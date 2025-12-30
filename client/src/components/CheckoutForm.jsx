import React, { useState } from 'react';
import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { ORDER_ENDPOINTS } from '../constants/api'; // Assuming you have an api.js

const CheckoutForm = ({ totalPrice, shippingAddress, cartItems }) => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [paymentError, setPaymentError] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('Stripe');

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setPaymentError(null);

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Please log in to complete your order.');
        navigate('/login');
        return;
      }

      let paymentResult = null;

      if (paymentMethod === 'Stripe') {
        if (!stripe || !elements) {
          return;
        }

        // Create PaymentIntent on your server
        const { data: clientSecretData } = await axios.post(
          ORDER_ENDPOINTS.CREATE_PAYMENT_INTENT,
          { amount: totalPrice },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        const clientSecret = clientSecretData.clientSecret;

        const paymentResultStripe = await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card: elements.getElement(CardElement),
            billing_details: {
              name: shippingAddress.fullName || 'Guest',
              email: localStorage.getItem('userEmail'),
            },
          },
        });

        if (paymentResultStripe.error) {
          setPaymentError(paymentResultStripe.error.message);
          toast.error(paymentResultStripe.error.message);
          setLoading(false);
          return;
        }

        if (paymentResultStripe.paymentIntent.status !== 'succeeded') {
          setPaymentError('Payment failed or was not authorized.');
          toast.error('Payment failed or was not authorized.');
          setLoading(false);
          return;
        }

        paymentResult = {
          id: paymentResultStripe.paymentIntent.id,
          status: paymentResultStripe.paymentIntent.status,
          update_time: new Date().toISOString(),
          email_address: localStorage.getItem('userEmail'),
        };
      }

      // Create the order
      const orderData = {
        orderItems: cartItems.map(item => ({
          product: item.product,
          name: item.name,
          image: item.image,
          price: item.price,
          qty: item.qty,
          size: item.size
        })),
        shippingAddress: shippingAddress,
        paymentMethod: paymentMethod,
        totalPrice: totalPrice,
        paymentResult: paymentResult,
      };

      const { data: order } = await axios.post(ORDER_ENDPOINTS.CREATE_ORDER, orderData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success('Order placed successfully!');
      navigate(`/order-success/${order._id}`);
    } catch (error) {
      console.error('Error during checkout:', error);
      setPaymentError(error.response?.data?.message || 'An unexpected error occurred.');
      toast.error(error.response?.data?.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mt-6">
      <h2 className="text-2xl font-bold mb-4">Payment Information</h2>
      
      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-bold mb-2">Payment Method</label>
        <div className="flex items-center mb-2">
          <input
            type="radio"
            id="stripe"
            name="paymentMethod"
            value="Stripe"
            checked={paymentMethod === 'Stripe'}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="mr-2"
          />
          <label htmlFor="stripe" className="text-gray-700">Credit/Debit Card (Stripe)</label>
        </div>
        <div className="flex items-center">
          <input
            type="radio"
            id="cod"
            name="paymentMethod"
            value="COD"
            checked={paymentMethod === 'COD'}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="mr-2"
          />
          <label htmlFor="cod" className="text-gray-700">Cash on Delivery</label>
        </div>
      </div>

      {paymentMethod === 'Stripe' && (
        <div className="mb-4">
          <label htmlFor="card-element" className="block text-gray-700 text-sm font-bold mb-2">
            Credit or debit card
          </label>
          <div className="border border-gray-300 p-3 rounded-md">
            <CardElement
              id="card-element"
              options={{
                style: {
                  base: {
                    fontSize: '16px',
                    color: '#424770',
                    '::placeholder': {
                      color: '#aab7c4',
                    },
                  },
                  invalid: {
                    color: '#9e2146',
                  },
                },
              }}
            />
          </div>
        </div>
      )}

      {paymentError && <div className="text-red-500 text-sm mb-4">{paymentError}</div>}
      <button
        type="submit"
        disabled={loading || (paymentMethod === 'Stripe' && (!stripe || !elements))}
        className={`w-full py-3 text-lg font-semibold rounded-md transition duration-300
          ${loading || (paymentMethod === 'Stripe' && (!stripe || !elements)) ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
      >
        {loading ? 'Processing...' : `Place Order - $${totalPrice.toFixed(2)}`}
      </button>
    </form>
  );
};

export default CheckoutForm;
