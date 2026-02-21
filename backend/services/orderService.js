const Order = require('../models/OrderModel');

const ALLOWED_ORDER_UPDATE_FIELDS = ['paymentStatus', 'deliveryStatus'];
const VALID_PAYMENT_STATUSES = ['awaiting', 'paid', 'failed'];
const VALID_DELIVERY_STATUSES = ['processing', 'delivered', 'canceled'];

// Create a new order.
const createOrder = async ({ items, name, address, phone, email, totalAmount }) => {
  const newOrder = new Order({
    items,
    name,
    address,
    phone,
    email,
    totalAmount,
  });

  await newOrder.save();
  return newOrder;
};

// Get orders with pagination and optional search.
const getOrders = async ({ page, limit, search } = {}) => {
  const filter = {};

  if (search) {
    filter.name = { $regex: search, $options: 'i' };
  }

  // If no pagination params, return all (for backwards compatibility)
  if (!page && !limit) {
    const orders = await Order.find(filter).sort({ date: -1 }).lean();
    return { orders, total: orders.length, page: 1, totalPages: 1 };
  }

  const pageNum = Math.max(parseInt(page) || 1, 1);
  const limitNum = Math.min(Math.max(parseInt(limit) || 10, 1), 100);
  const skip = (pageNum - 1) * limitNum;

  const [orders, total] = await Promise.all([
    Order.find(filter).sort({ date: -1 }).skip(skip).limit(limitNum).lean(),
    Order.countDocuments(filter),
  ]);

  return {
    orders,
    total,
    page: pageNum,
    totalPages: Math.ceil(total / limitNum),
  };
};

// Delete an order by ID.
const deleteOrder = async (id) => {
  const order = await Order.findByIdAndDelete(id);
  if (!order) {
    throw { status: 404, message: 'Order not found' };
  }
  return order;
};

// Update an order with whitelisted fields only.
const updateOrder = async (id, data) => {
  const filtered = {};
  for (const key of ALLOWED_ORDER_UPDATE_FIELDS) {
    if (data[key] !== undefined) {
      filtered[key] = data[key];
    }
  }

  if (Object.keys(filtered).length === 0) {
    throw { status: 400, message: 'No valid fields to update.' };
  }

  // Validate field values
  if (filtered.paymentStatus && !VALID_PAYMENT_STATUSES.includes(filtered.paymentStatus)) {
    throw { status: 400, message: `Invalid payment status. Must be one of: ${VALID_PAYMENT_STATUSES.join(', ')}` };
  }
  if (filtered.deliveryStatus && !VALID_DELIVERY_STATUSES.includes(filtered.deliveryStatus)) {
    throw { status: 400, message: `Invalid delivery status. Must be one of: ${VALID_DELIVERY_STATUSES.join(', ')}` };
  }

  const updatedOrder = await Order.findByIdAndUpdate(
    id,
    { $set: filtered },
    { new: true }
  );

  if (!updatedOrder) {
    throw { status: 404, message: 'Order not found' };
  }

  return updatedOrder;
};

module.exports = {
  createOrder,
  getOrders,
  deleteOrder,
  updateOrder,
};
