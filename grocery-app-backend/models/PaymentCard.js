const mongoose = require('mongoose');

const paymentCardSchema = mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  cardType: { type: String, enum: ['Visa', 'Mastercard'], required: true },
  last4: { type: String, required: true },
  expiry: { type: String, required: true },
  cardHolder: { type: String, required: true },
  isDefault: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('PaymentCard', paymentCardSchema);