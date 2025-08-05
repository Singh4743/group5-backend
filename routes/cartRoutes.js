const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const auth = require('../middleware/auth');

// Add product to cart
router.post('/', auth, async (req, res) => {
  try {
    const { user, product, quantity } = req.body;
    let cart = await Cart.findOne({ user });
    if (!cart) {
      cart = new Cart({ user, products: [{ product, quantity }] });
    } else {
      const productIndex = cart.products.findIndex(p => p.product.toString() === product);
      if (productIndex > -1) {
        cart.products[productIndex].quantity += quantity;
      } else {
        cart.products.push({ product, quantity });
      }
    }
    await cart.save();
    res.json(cart);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get cart for a user
router.get('/:userId', auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.params.userId }).populate('products.product');
    if (!cart) return res.status(404).json({ message: 'Cart not found' });
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;