// scripts/migrateProducts.js
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');

dotenv.config();

const migrateProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Saare products lo
    const products = await Product.find({});

    for (let product of products) {
      // Default weight assign karo category ke according
      let weight = '500g';
      
      if (product.category === 'Meat') {
        weight = '1kg';
      } else if (product.category === 'Bakery') {
        weight = '1pc';
      }

      // Update product
      product.weight = weight;
      await product.save();
      console.log(`✅ Updated: ${product.name} -> ${weight}`);
    }

    console.log('🎉 Migration complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

migrateProducts();