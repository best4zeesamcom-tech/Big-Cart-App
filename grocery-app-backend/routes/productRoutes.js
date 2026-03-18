const express = require('express');
const { 
  getProducts, 
  getProductById, 
  getCategories, 
  getFeaturedProducts 
} = require('../controllers/productController');

const router = express.Router();

router.get('/', getProducts);
router.get('/categories', getCategories);
router.get('/featured', getFeaturedProducts);
router.get('/:id', getProductById);

module.exports = router;