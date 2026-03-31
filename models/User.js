const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  robloxUserId: { type: Number, unique: true },
  username: String,

  tnvTokens: { type: Number, default: 0 },
  timeTokens: { type: Number, default: 0 },

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("User", UserSchema);