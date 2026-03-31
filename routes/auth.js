const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Create or get user
router.post("/login", async (req, res) => {
  const { robloxUserId, username } = req.body;

  let user = await User.findOne({ robloxUserId });

  if (!user) {
    user = new User({
      robloxUserId,
      username,
      tnvTokens: 100, // starter bonus
      timeTokens: 50
    });

    await user.save();
  }

  res.json(user);
});

module.exports = router;