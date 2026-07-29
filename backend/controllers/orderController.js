const prisma = require('../config/db');

const createOrder = async (req, res) => {
  try {
    const {
      items,
      orderType,
      tableNumber,
      deliveryAddress,
      deliveryPhone,
      customerName,
      customerEmail,
      specialInstructions,
      paymentMethod,
      userId
    } = req.body;

    const orderNumber = 'LC' + Date.now().toString().slice(-6) + Math.floor(Math.random() * 1000).toString().padStart(3, '0');

    const orderItems = items.map(item => ({
      menuItemId: item.menuItemId || item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      subtotal: item.price * item.quantity
    }));

    const subtotal = orderItems.reduce((sum, item) => sum + item.subtotal, 0);
    const deliveryFee = orderType === 'livraison' ? 5.99 : 0;
    const tax = subtotal * 0.1;
    const total = subtotal + deliveryFee + tax;

    const estimatedTime = orderType === 'livraison' ? 40 : orderType === 'emporter' ? 25 : 20;

    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId: userId || null,   // allow null for guest orders
        orderType,
        tableNumber: orderType === 'sur-place' ? tableNumber : null,
        deliveryAddress: orderType === 'livraison' ? deliveryAddress : null,
        deliveryPhone,
        customerName,
        customerEmail,
        specialInstructions,
        paymentMethod: paymentMethod || 'cash',
        subtotal,
        deliveryFee,
        tax,
        total,
        estimatedTime,
        items: { create: orderItems }
      },
      include: { items: true }
    });

    res.status(201).json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const { status } = req.query;
    let where = {};
    if (status) where.status = status;

    const orders = await prisma.order.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: { items: true }
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await prisma.order.update({
      where: { id: parseInt(req.params.id) },
      data: { status, updatedAt: new Date() }
    });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getOrderStats = async (req, res) => {
  try {
    const totalOrders = await prisma.order.count();
    const pendingOrders = await prisma.order.count({ where: { status: 'pending' } });
    const todayOrders = await prisma.order.count({
      where: { createdAt: { gte: new Date(new Date().setHours(0, 0, 0, 0)) } }
    });
    const revenue = await prisma.order.aggregate({
      _sum: { total: true },
      where: { status: { not: 'cancelled' } }
    });

    res.json({
      totalOrders,
      pendingOrders,
      todayOrders,
      totalRevenue: revenue._sum.total || 0
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createOrder, getAllOrders, updateOrderStatus, getOrderStats };