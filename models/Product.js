const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  description: { type: String, required: true },
  image: { type: String, required: true },
  pricing: { type: Number, required: true, min: 0 },
  shippingCost: { type: Number, required: true, min: 0 },
});

module.exports = mongoose.model('Product', productSchema);