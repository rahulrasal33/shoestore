import React from 'react';
import { Link } from 'react-router-dom';

const OrderList = ({ orders }) => {
  return (
    <>
      {orders.length === 0 ? (
        <div className="text-center py-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">You haven't placed any orders yet.</h2>
          <Link to="/" className="text-blue-600 hover:underline">
            Go shopping
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200 rounded-lg">
            <thead>
              <tr>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">Order ID</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">Date</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">Total</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">Paid</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200">Delivered</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b border-gray-200"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {orders.map((order) => (
                <tr key={order._id}>
                  <td className="py-4 px-6 whitespace-nowrap">{order._id}</td>
                  <td className="py-4 px-6 whitespace-nowrap">{new Date(order.createdAt).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</td>
                  <td className="py-4 px-6 whitespace-nowrap">${order.totalPrice.toFixed(2)}</td>
                  <td className="py-4 px-6 whitespace-nowrap">
                    {order.isPaid ? (
                      <span className="text-green-600">Paid on {new Date(order.paidAt).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    ) : (
                      <span className="text-red-600">Not Paid</span>
                    )}
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap">
                    {/* Assuming order.isDelivered field will be added later */}
                    <span className="text-yellow-600">Pending</span>
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap text-right text-sm font-medium">
                    <Link to={`/orders/${order._id}`} className="text-blue-600 hover:text-blue-900">
                      Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
};

export default OrderList;
