const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.post("/", async (req, res) => {
  const { fromId, toId, amount } = req.body;

  const sender = await User.findOne({ robloxUserId: fromId });
  const receiver = await User.findOne({ robloxUserId: toId });

  if (!sender || !receiver) {
    return res.status(400).json({ error: "User not found" });
  }

  if (sender.tnvTokens < amount) {
    return res.status(400).json({ error: "Not enough balance" });
  }

  sender.tnvTokens -= amount;
  receiver.tnvTokens += amount;

  await sender.save();
  await receiver.save();

  res.json({ message: "Transfer successful" });
});

module.exports = router;