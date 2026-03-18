const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
  // Tumhara existing fields
  name: { type: String, required: true },
  price: { type: Number, required: true },
  weight: { type: String, required: true },
  category: { type: String, required: true },
  image: { type: String, required: true },
  description: { type: String, default: 'Fresh and organic product' },
  inStock: { type: Boolean, default: true },
  discount: { type: Number, default: 0 },
  featured: { type: Boolean, default: false },
  
  // Naye fields jo database mein hain
  originalPrice: { type: Number },
  rating: { type: Number, default: 0 },
  reviews: { type: Number, default: 0 },
  isOrganic: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);