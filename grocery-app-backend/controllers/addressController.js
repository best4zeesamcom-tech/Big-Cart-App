const asyncHandler = require('express-async-handler');
const Address = require('../models/Address');

// @desc    Get user addresses
// @route   GET /api/address
const getAddresses = asyncHandler(async (req, res) => {
  const addresses = await Address.find({ user: req.user._id });
  res.json(addresses);
});

// @desc    Add new address
// @route   POST /api/address
const addAddress = asyncHandler(async (req, res) => {
  const { type, address, city, zipCode, country } = req.body;

  const newAddress = await Address.create({
    user: req.user._id,
    type,
    address,
    city,
    zipCode,
    country,
  });

  res.status(201).json(newAddress);
});

// @desc    Update address
// @route   PUT /api/address/:id
const updateAddress = asyncHandler(async (req, res) => {
  const address = await Address.findById(req.params.id);

  if (!address) {
    res.status(404);
    throw new Error('Address not found');
  }

  if (address.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  address.type = req.body.type || address.type;
  address.address = req.body.address || address.address;
  address.city = req.body.city || address.city;
  address.zipCode = req.body.zipCode || address.zipCode;
  address.country = req.body.country || address.country;

  const updatedAddress = await address.save();
  res.json(updatedAddress);
});

// @desc    Delete address
// @route   DELETE /api/address/:id
const deleteAddress = asyncHandler(async (req, res) => {
  const address = await Address.findById(req.params.id);

  if (!address) {
    res.status(404);
    throw new Error('Address not found');
  }

  if (address.user.toString() !== req.user._id.toString()) {
    res.status(401);
    throw new Error('Not authorized');
  }

  await address.deleteOne();
  res.json({ message: 'Address removed' });
});

// @desc    Set default address
// @route   PUT /api/address/:id/default
const setDefaultAddress = asyncHandler(async (req, res) => {
  // Remove default from all addresses
  await Address.updateMany(
    { user: req.user._id },
    { isDefault: false }
  );

  // Set new default
  const address = await Address.findById(req.params.id);
  
  if (!address) {
    res.status(404);
    throw new Error('Address not found');
  }

  address.isDefault = true;
  await address.save();

  res.json(address);
});

module.exports = { 
  getAddresses, 
  addAddress, 
  updateAddress, 
  deleteAddress,
  setDefaultAddress 
};