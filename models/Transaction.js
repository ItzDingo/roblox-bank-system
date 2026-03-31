const mongoose = require("mongoose");

const TransactionSchema = new mongoose.Schema({
  fromUserId: Number,
  toUserId: Number,

  type: String, // transfer, deposit, withdraw, exchange

  amount: Number,
  fromCurrency: String,
  toCurrency: String,

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Transaction", TransactionSchema);