const asyncHandler = require('express-async-handler');
const Cart = require('../models/Cart');
const Product = require('../models/Product');

// @desc    Get user cart
// @route   GET /api/cart
const getCart = asyncHandler(async (req, res) => {
  let cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    cart = await Cart.create({ user: req.user._id, items: [], totalPrice: 0 });
  }

  res.json(cart);
});

// @desc    Add item to cart
// @route   POST /api/cart
const addToCart = asyncHandler(async (req, res) => {
  const { productId, quantity } = req.body;

  const product = await Product.findById(productId);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  let cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    cart = await Cart.create({ user: req.user._id, items: [], totalPrice: 0 });
  }

  // Check if product already in cart
  const existingItem = cart.items.find(item => 
    item.product.toString() === productId
  );

  if (existingItem) {
    existingItem.quantity += quantity || 1;
  } else {
    cart.items.push({
      product: productId,
      name: product.name,
      price: product.price,
      weight: product.weight,
      image: product.image,
      quantity: quantity || 1,
    });
  }

  // Calculate total price
  cart.totalPrice = cart.items.reduce((total, item) => 
    total + (item.price * item.quantity), 0
  );

  await cart.save();
  res.json(cart);
});

// @desc    Update cart item quantity
// @route   PUT /api/cart/:itemId
const updateCartItem = asyncHandler(async (req, res) => {
  const { quantity } = req.body;
  const cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    res.status(404);
    throw new Error('Cart not found');
  }

  const item = cart.items.id(req.params.itemId);
  if (!item) {
    res.status(404);
    throw new Error('Item not found in cart');
  }

  item.quantity = quantity;

  // Recalculate total
  cart.totalPrice = cart.items.reduce((total, item) => 
    total + (item.price * item.quantity), 0
  );

  await cart.save();
  res.json(cart);
});

// @desc    Remove item from cart
// @route   DELETE /api/cart/:itemId
const removeFromCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    res.status(404);
    throw new Error('Cart not found');
  }

  cart.items = cart.items.filter(item => 
    item._id.toString() !== req.params.itemId
  );

  cart.totalPrice = cart.items.reduce((total, item) => 
    total + (item.price * item.quantity), 0
  );

  await cart.save();
  res.json(cart);
});

module.exports = { getCart, addToCart, updateCartItem, removeFromCart };