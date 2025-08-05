const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const auth = require('../middleware/auth');

// Create an order
router.post('/', auth, async (req, res) => {
  try {
    const { user, shippingAddress } = req.body;
    const cart = await Cart.findOne({ user }).populate('products.product');
    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    let totalAmount = 0;
    for (const item of cart.products) {
      totalAmount += item.product.pricing * item.quantity + item.product.shippingCost;
    }

    const order = new Order({
      user,
      products: cart.products,
      totalAmount,
      shippingAddress,
    });

    await order.save();
    await Cart.findOneAndDelete({ user }); // Clear cart after order
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get orders for a user
router.get('/:userId', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.params.userId }).populate('products.product');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;