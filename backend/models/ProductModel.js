const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  imageUrl: String,
});

// Indexes for common queries
productSchema.index({ category: 1 });
productSchema.index({ name: 'text' });
productSchema.index({ price: 1 });

module.exports = mongoose.model('Product', productSchema);