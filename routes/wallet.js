const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Get balance
router.post("/balance", async (req, res) => {
  const { robloxUserId } = req.body;

  const user = await User.findOne({ robloxUserId });
  res.json(user);
});

// Deposit
router.post("/deposit", async (req, res) => {
  const { robloxUserId, amount, currency } = req.body;

  const user = await User.findOne({ robloxUserId });

  if (currency === "TNV") user.tnvTokens += amount;
  if (currency === "TIME") user.timeTokens += amount;

  await user.save();

  res.json(user);
});

// Withdraw
router.post("/withdraw", async (req, res) => {
  const { robloxUserId, amount, currency } = req.body;

  const user = await User.findOne({ robloxUserId });

  if (currency === "TNV" && user.tnvTokens >= amount) {
    user.tnvTokens -= amount;
  }

  if (currency === "TIME" && user.timeTokens >= amount) {
    user.timeTokens -= amount;
  }

  await user.save();

  res.json(user);
});

module.exports = router;