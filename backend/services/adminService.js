const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Order = require('../models/OrderModel');
const Product = require('../models/ProductModel');

// Authenticate admin and return a JWT token.
const login = async (email, password) => {
  if (email !== process.env.ADMIN_EMAIL) {
    throw { status: 401, message: 'Invalid email' };
  }

  const isMatch = await bcrypt.compare(password, process.env.ADMIN_PASSWORD_HASH);
  if (!isMatch) {
    throw { status: 401, message: 'Invalid password' };
  }

  const token = jwt.sign(
    { email: process.env.ADMIN_EMAIL, role: 'admin' },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );

  return token;
};

// Get analytics data using MongoDB aggregation pipelines.
const getAnalytics = async () => {
  const today = new Date();
  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  sevenDaysAgo.setHours(0, 0, 0, 0);

  // Run all aggregations in parallel
  const [
    salesResult,
    orderCount,
    productCount,
    last7DaysResult,
    orderStatusResult,
    paymentStatusResult,
    mostOrderedResult,
  ] = await Promise.all([
    // Total paid sales
    Order.aggregate([
      { $match: { paymentStatus: 'paid' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } },
    ]),

    // Order count
    Order.countDocuments(),

    // Product count
    Product.countDocuments(),

    // Sales in the last 7 days (paid only)
    Order.aggregate([
      {
        $match: {
          paymentStatus: 'paid',
          date: { $gte: sevenDaysAgo },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$date' },
          },
          total: { $sum: '$totalAmount' },
        },
      },
      { $sort: { _id: 1 } },
    ]),

    // Order status counts
    Order.aggregate([
      {
        $group: {
          _id: '$deliveryStatus',
          count: { $sum: 1 },
        },
      },
    ]),

    // Payment status counts
    Order.aggregate([
      {
        $group: {
          _id: '$paymentStatus',
          count: { $sum: 1 },
        },
      },
    ]),

    // Most ordered items
    Order.aggregate([
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.name',
          quantity: { $sum: '$items.quantity' },
        },
      },
      { $sort: { quantity: -1 } },
      { $limit: 10 },
    ]),
  ]);

  // Process total sales
  const sales = salesResult.length > 0 ? salesResult[0].total : 0;

  // Process last 7 days sales into an array of 7 values
  const last7DaysSales = Array(7).fill(0);
  last7DaysResult.forEach((entry) => {
    const entryDate = new Date(entry._id);
    const diffInDays = Math.floor(
      (today.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24)
    );
    if (diffInDays >= 0 && diffInDays < 7) {
      last7DaysSales[6 - diffInDays] = entry.total;
    }
  });

  // Process order status
  const orderStatusData = { delivered: 0, canceled: 0, processing: 0 };
  orderStatusResult.forEach((entry) => {
    if (entry._id in orderStatusData) {
      orderStatusData[entry._id] = entry.count;
    }
  });

  // Process payment status
  const paymentStatusData = { paid: 0, failed: 0, awaiting: 0 };
  paymentStatusResult.forEach((entry) => {
    if (entry._id in paymentStatusData) {
      paymentStatusData[entry._id] = entry.count;
    }
  });

  // Process most ordered items
  const topItems = mostOrderedResult.slice(0, 4).map((item) => ({
    name: item._id,
    quantity: item.quantity,
  }));
  const otherQuantity = mostOrderedResult
    .slice(4)
    .reduce((sum, item) => sum + item.quantity, 0);
  if (otherQuantity > 0) {
    topItems.push({ name: 'Other', quantity: otherQuantity });
  }

  return {
    sales,
    last7DaysSales,
    orderCount,
    productCount,
    mostOrderedItems: topItems,
    orderStatusData,
    paymentStatusData,
  };
};

module.exports = {
  login,
  getAnalytics,
};
