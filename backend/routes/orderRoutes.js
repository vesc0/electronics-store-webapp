const express = require('express');
const router = express.Router();
const authAdmin = require('../middlewares/authAdminMiddleware');
const validateOrder = require('../middlewares/validateOrderMiddleware');
const orderService = require('../services/orderService');

router.post('/', validateOrder, async (req, res, next) => {
  try {
    const { items, name, address, phone, email, totalAmount } = req.body;
    await orderService.createOrder({ items, name, address, phone, email, totalAmount });
    res.status(201).json({ message: 'Order placed successfully' });
  } catch (error) {
    next(error);
  }
});

// Protected routes with authAdmin
// GET /api/orders — supports pagination and search
// Query params: page, limit, search
router.get('/', authAdmin, async (req, res, next) => {
  try {
    const { page, limit, search } = req.query;
    const result = await orderService.getOrders({ page, limit, search });
    res.json(result);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', authAdmin, async (req, res, next) => {
  try {
    await orderService.deleteOrder(req.params.id);
    res.json({ message: 'Order deleted successfully' });
  } catch (error) {
    next(error);
  }
});

router.patch('/:id', authAdmin, async (req, res, next) => {
  try {
    const updatedOrder = await orderService.updateOrder(req.params.id, req.body);
    res.json({ message: 'Order updated successfully', updatedOrder });
  } catch (error) {
    next(error);
  }
});

module.exports = router;