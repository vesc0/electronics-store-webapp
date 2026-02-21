"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { FaCheckCircle, FaTimesCircle, FaClock } from "react-icons/fa";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
const DELIVERY_FEE_THRESHOLD = 19;
const DELIVERY_FEE = 5;

interface OrderItem {
  _id: string;
  name: string;
  price: number;
  quantity: number;
}

interface Order {
  _id: string;
  items: OrderItem[];
  name: string;
  address: string;
  phone: string;
  totalAmount: number;
  date: string;
  paymentStatus: string;
  deliveryStatus: string;
}

const Orders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const ordersPerPage = 4;

  const fetchOrders = async (page: number, search: string) => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/api/orders`, {
        params: { page, limit: ordersPerPage, search },
        withCredentials: true,
      });
      setOrders(response.data.orders);
      setTotalPages(response.data.totalPages);
    } catch (err) {
      setError("Failed to fetch orders.");
      console.error("Error fetching orders:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders(currentPage, searchTerm);
  }, [currentPage]);

  useEffect(() => {
    setCurrentPage(1);
    fetchOrders(1, searchTerm);
  }, [searchTerm]);

  const updateStatus = async (id: string, field: string, value: string) => {
    try {
      await axios.patch(
        `${API_URL}/api/orders/${id}`,
        { [field]: value },
        { withCredentials: true },
      );
      setOrders((prev) =>
        prev.map((order) =>
          order._id === id ? { ...order, [field]: value } : order
        )
      );
    } catch (err) {
      console.error(`Error updating ${field}:`, err);
    }
  };

  const removeOrder = async (id: string) => {
    try {
      await axios.delete(`${API_URL}/api/orders/${id}`, { withCredentials: true });
      // Refresh current page after deletion
      fetchOrders(currentPage, searchTerm);
    } catch (err) {
      console.error("Error removing order:", err);
    }
  };

  const getPaymentIcon = (status: string) => {
    switch (status) {
      case "paid":
        return <FaCheckCircle className="text-green-500" />;
      case "failed":
        return <FaTimesCircle className="text-red-500" />;
      default:
        return <FaClock className="text-blue-500" />;
    }
  };

  // Calculate delivery fee from items subtotal (totalAmount may already include fee)
  const getDeliveryFee = (order: Order) => {
    const subtotal = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return subtotal < DELIVERY_FEE_THRESHOLD ? DELIVERY_FEE : 0;
  };

  const paymentStatusOptions = ["awaiting", "paid", "failed"];
  const deliveryStatusOptions = ["processing", "delivered", "canceled"];

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="p-6">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search orders by customer name"
        className="block w-full max-w-lg mx-auto border dark:border-gray-600 rounded-md px-4 py-2 mb-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400"
      />

      {loading ? (
        <p>Loading orders...</p>
      ) : error ? (
        <p className="text-red-500 text-center">{error}</p>
      ) : orders.length === 0 ? (
        <p className="text-center">No orders found.</p>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border-gray-300 dark:border-gray-600 mb-4 min-w-[800px]">
              <thead className="bg-gray-200 dark:bg-gray-800">
                <tr>
                  <th className="px-3 py-2 border-b dark:border-gray-600">Date</th>
                  <th className="px-3 py-2 border-b dark:border-gray-600">Customer</th>
                  <th className="px-3 py-2 border-b dark:border-gray-600">Ordered Items</th>
                  <th className="px-3 py-2 border-b dark:border-gray-600">Delivery Fee</th>
                  <th className="px-3 py-2 border-b dark:border-gray-600">Total Amount</th>
                  <th className="px-3 py-2 border-b dark:border-gray-600">Payment</th>
                  <th className="px-3 py-2 border-b dark:border-gray-600">Delivery</th>
                  <th className="px-3 py-2 border-b dark:border-gray-600">Remove</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id} className="text-center">
                    <td className="px-3 py-2 border-b dark:border-gray-600 break-words max-w-[120px]">
                      {new Date(order.date).toLocaleString()}
                    </td>
                    <td className="px-3 py-2 border-b dark:border-gray-600 break-words max-w-[200px]">
                      <div>{order.name}</div>
                      <div>{order.address}</div>
                      <div>{order.phone}</div>
                    </td>
                    <td className="px-3 py-2 border-b dark:border-gray-600 break-words max-w-[250px]">
                      <ul className="pl-4 list-disc text-left">
                        {order.items.map((item) => (
                          <li key={item._id}>
                            {item.name} - {item.quantity}x ${item.price.toFixed(2)}
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className="px-3 py-2 border-b dark:border-gray-600 break-words max-w-[100px]">
                      ${getDeliveryFee(order)}
                    </td>
                    <td className="px-3 py-2 border-b dark:border-gray-600 break-words max-w-[100px]">
                      ${order.totalAmount.toFixed(2)}
                    </td>
                    <td className="px-3 py-2 text-center border-b dark:border-gray-600 break-words max-w-[150px]">
                      <div className="flex items-center justify-center gap-2">
                        {getPaymentIcon(order.paymentStatus)}
                        <select
                          className="border dark:border-gray-600 rounded-md px-2 py-1 bg-white dark:bg-gray-700 dark:text-gray-100"
                          value={order.paymentStatus}
                          onChange={(e) =>
                            updateStatus(order._id, "paymentStatus", e.target.value)
                          }
                        >
                          {paymentStatusOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </td>
                    <td className="px-3 py-2 text-center border-b dark:border-gray-600 break-words max-w-[150px]">
                      <select
                        className={`px-2 py-1 rounded ${order.deliveryStatus === "delivered"
                          ? "bg-green-500 text-white"
                          : order.deliveryStatus === "canceled"
                            ? "bg-red-500 text-white"
                            : "bg-blue-500 text-white"
                          }`}
                        value={order.deliveryStatus}
                        onChange={(e) =>
                          updateStatus(order._id, "deliveryStatus", e.target.value)
                        }
                      >
                        {deliveryStatusOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-3 py-2 text-center border-b dark:border-gray-600 break-words max-w-[100px]">
                      <button
                        className="px-2 py-1 bg-red-500 text-white rounded"
                        onClick={() => removeOrder(order._id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-center items-center gap-2">
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index}
                className={`px-3 py-1 rounded ${currentPage === index + 1
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 dark:bg-gray-700 dark:text-gray-100"
                  }`}
                onClick={() => handlePageChange(index + 1)}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );


};

export default Orders;