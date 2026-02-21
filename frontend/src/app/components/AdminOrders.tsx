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
    <div className="p-4 sm:p-6">
      <input
        type="text"
        id="order-search"
        name="order-search"
        autoComplete="off"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search orders by customer name"
        className="block w-full max-w-lg mx-auto border dark:border-gray-600 rounded-md px-4 py-2 mb-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400 text-sm sm:text-base"
      />

      {loading ? (
        <p className="text-center">Loading orders...</p>
      ) : error ? (
        <p className="text-red-500 text-center">{error}</p>
      ) : orders.length === 0 ? (
        <p className="text-center">No orders found.</p>
      ) : (
        <>
          {/* Desktop table view */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full border-collapse border-gray-300 dark:border-gray-600 mb-4 min-w-[800px]">
              <thead className="bg-gray-200 dark:bg-gray-800">
                <tr>
                  <th className="px-3 py-2 border-b dark:border-gray-600 text-sm">Date</th>
                  <th className="px-3 py-2 border-b dark:border-gray-600 text-sm">Customer</th>
                  <th className="px-3 py-2 border-b dark:border-gray-600 text-sm">Ordered Items</th>
                  <th className="px-3 py-2 border-b dark:border-gray-600 text-sm">Delivery Fee</th>
                  <th className="px-3 py-2 border-b dark:border-gray-600 text-sm">Total Amount</th>
                  <th className="px-3 py-2 border-b dark:border-gray-600 text-sm">Payment</th>
                  <th className="px-3 py-2 border-b dark:border-gray-600 text-sm">Delivery</th>
                  <th className="px-3 py-2 border-b dark:border-gray-600 text-sm">Remove</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id} className="text-center text-sm">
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
                    <td className="px-3 py-2 border-b dark:border-gray-600">
                      ${getDeliveryFee(order)}
                    </td>
                    <td className="px-3 py-2 border-b dark:border-gray-600">
                      ${order.totalAmount.toFixed(2)}
                    </td>
                    <td className="px-3 py-2 text-center border-b dark:border-gray-600">
                      <div className="flex items-center justify-center gap-2">
                        {getPaymentIcon(order.paymentStatus)}
                        <select
                          id={`payment-status-${order._id}`}
                          name="paymentStatus"
                          autoComplete="off"
                          className="border dark:border-gray-600 rounded-md px-2 py-1 bg-white dark:bg-gray-700 dark:text-gray-100 text-sm"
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
                    <td className="px-3 py-2 text-center border-b dark:border-gray-600">
                      <select
                        id={`delivery-status-${order._id}`}
                        name="deliveryStatus"
                        autoComplete="off"
                        className={`px-2 py-1 rounded text-sm ${order.deliveryStatus === "delivered"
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
                    <td className="px-3 py-2 text-center border-b dark:border-gray-600">
                      <button
                        className="px-2 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-400 transition-colors"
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

          {/* Mobile/tablet card view */}
          <div className="lg:hidden space-y-4 mb-4">
            {orders.map((order) => (
              <div key={order._id} className="border dark:border-gray-700 rounded-lg p-4 bg-white dark:bg-gray-800/50">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="font-semibold text-sm sm:text-base">{order.name}</p>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{order.address}</p>
                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{order.phone}</p>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(order.date).toLocaleDateString()}
                  </p>
                </div>
                <div className="mb-3">
                  <p className="text-xs font-semibold mb-1 text-gray-600 dark:text-gray-400">Items:</p>
                  <ul className="pl-4 list-disc text-xs sm:text-sm">
                    {order.items.map((item) => (
                      <li key={item._id}>
                        {item.name} - {item.quantity}x ${item.price.toFixed(2)}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-3 items-center justify-between text-sm mb-3">
                  <span>Delivery: ${getDeliveryFee(order)}</span>
                  <span className="font-bold">Total: ${order.totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex flex-wrap gap-2 items-center">
                  <div className="flex items-center gap-1">
                    {getPaymentIcon(order.paymentStatus)}
                    <select
                      id={`mobile-payment-status-${order._id}`}
                      name="paymentStatus"
                      autoComplete="off"
                      className="border dark:border-gray-600 rounded-md px-2 py-1 bg-white dark:bg-gray-700 dark:text-gray-100 text-xs sm:text-sm"
                      value={order.paymentStatus}
                      onChange={(e) =>
                        updateStatus(order._id, "paymentStatus", e.target.value)
                      }
                    >
                      {paymentStatusOptions.map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                  <select
                    id={`mobile-delivery-status-${order._id}`}
                    name="deliveryStatus"
                    autoComplete="off"
                    className={`px-2 py-1 rounded text-xs sm:text-sm ${order.deliveryStatus === "delivered"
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
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                  <button
                    className="px-2 py-1 bg-red-500 text-white rounded text-xs sm:text-sm hover:bg-red-400 transition-colors ml-auto"
                    onClick={() => removeOrder(order._id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center items-center gap-2">
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index}
                className={`px-3 py-1 rounded text-sm sm:text-base transition-colors ${currentPage === index + 1
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 dark:bg-gray-700 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-600"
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