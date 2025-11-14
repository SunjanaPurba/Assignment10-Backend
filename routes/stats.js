const express = require("express");
const router = express.Router();
const Challenge = require("../models/Challenge");
const UserChallenge = require("../models/UserChallenge");
const Tip = require("../models/Tip");
const Event = require("../models/Event");

router.get("/", async (req, res, next) => {
  try {
    const challengesCount = await Challenge.countDocuments();
    const usersCount = await UserChallenge.distinct("userId").then(
      (a) => a.length
    );
    const totalParticipants = await Challenge.aggregate([
      { $group: { _id: null, total: { $sum: "$participants" } } },
    ]);
    const totalParticipantsVal =
      (totalParticipants[0] && totalParticipants[0].total) || 0;
    res.json({
      challenges: challengesCount,
      users: usersCount,
      participants: totalParticipantsVal,
      co2Saved: 0,
      plasticKg: 0,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
