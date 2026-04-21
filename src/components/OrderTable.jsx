import React, { useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrdersByCustomer } from "../store/ordersSlice";

const OrdersTable = () => {
  const [customerId, setCustomerId] = useState("");
 const {orders, loading} = useSelector((state) => state.orders);
  const [limit] = useState(100);
  const [offset, setOffset] = useState(0);
  const [total, setTotal] = useState(0);
  const dispatch = useDispatch();

  const fetchOrders = async (newOffset = 0) => {
 
dispatch(fetchOrdersByCustomer({ customerId, limit, offset: newOffset }));

  }

  const currentPage = Math.floor(offset / limit) + 1;
  const totalPages = Math.ceil(total / limit);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-2xl p-6">

        {/* Header */}
        <h2 className="text-2xl font-bold mb-4 text-gray-800">
          Orders Dashboard
        </h2>

        {/* Search */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            type="text"
            placeholder="Enter Customer ID (e.g. CUST6692)"
            value={customerId}
            onChange={(e) => setCustomerId(e.target.value)}
            className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          />
          <button
            onClick={() => fetchOrders(0)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition"
          >
            Fetch Orders
          </button>
        </div>

        {/* Info */}
        <div className="mb-3 text-sm text-gray-600">
          Total Orders: <span className="font-semibold">{total}</span>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200 text-gray-700 text-left">
                <th className="p-3">Order ID</th>
                <th className="p-3">Customer</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Status</th>
                <th className="p-3">Date</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center p-5">
                    Loading...
                  </td>
                </tr>
              ) : orders.length > 0 ? (
                orders.map((order) => (
                  <tr
                    key={order.order_id}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="p-3 text-sm">{order.order_id}</td>
                    <td className="p-3">{order.customer_id}</td>
                    <td className="p-3 font-medium text-green-600">
                      ₹{order.order_amount}
                    </td>
                    <td className="p-3">
                      <span className="px-3 py-1 text-xs rounded-full bg-yellow-100 text-yellow-700">
                        {order.status}
                      </span>
                    </td>
                    <td className="p-3 text-sm text-gray-600">
                      {new Date(order.order_date).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center p-5 text-gray-500">
                    No orders found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-6">
          <button
            onClick={() => fetchOrders(offset - limit)}
            disabled={offset === 0}
            className={`px-4 py-2 rounded-lg ${
              offset === 0
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-gray-700 text-white hover:bg-gray-800"
            }`}
          >
            Prev
          </button>

          <span className="text-gray-700 font-medium">
            Page {currentPage} of {totalPages}
          </span>

          <button
            onClick={() => fetchOrders(offset + limit)}
            disabled={offset + limit >= total}
            className={`px-4 py-2 rounded-lg ${
              offset + limit >= total
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-gray-700 text-white hover:bg-gray-800"
            }`}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrdersTable;