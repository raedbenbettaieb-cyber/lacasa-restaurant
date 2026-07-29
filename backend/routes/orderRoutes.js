const express = require('express');
const router = express.Router();
const {
  createOrder,
  getAllOrders,
  updateOrderStatus,
  getOrderStats
} = require('../controllers/orderController');
const { protectAdmin } = require('../middleware/auth');

// Public – anyone can place an order
router.post('/', createOrder);

// Admin only
router.get('/', protectAdmin, getAllOrders);
router.get('/stats', protectAdmin, getOrderStats);
router.put('/:id/status', protectAdmin, updateOrderStatus);

module.exports = router;