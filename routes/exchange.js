const express = require("express");
const router = express.Router();
const User = require("../models/User");

const RATE_TNV_TO_TIME = 1.25;
const RATE_TIME_TO_TNV = 0.8;

router.post("/", async (req, res) => {
  const { robloxUserId, amount, from } = req.body;

  const user = await User.findOne({ robloxUserId });

  if (from === "TNV") {
    if (user.tnvTokens < amount)
      return res.status(400).json({ error: "Not enough TNV" });

    user.tnvTokens -= amount;
    user.timeTokens += amount * RATE_TNV_TO_TIME;
  }

  if (from === "TIME") {
    if (user.timeTokens < amount)
      return res.status(400).json({ error: "Not enough TIME" });

    user.timeTokens -= amount;
    user.tnvTokens += amount * RATE_TIME_TO_TNV;
  }

  await user.save();

  res.json(user);
});

module.exports = router;