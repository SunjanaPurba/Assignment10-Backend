const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Challenge = require("../models/Challenge");
const UserChallenge = require("../models/UserChallenge");
const verifyToken = require("../middleware/verifyToken");

router.get("/", async (req, res, next) => {
  try {
    const { limit = 10, featured } = req.query;
    let filter = {};
    if (featured === "true") filter.featured = true;

    const challenges = await Challenge.find(filter)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));

    res.json(challenges);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid challenge ID" });
    }

    const challenge = await Challenge.findById(id);
    if (!challenge)
      return res.status(404).json({ message: "Challenge not found" });

    res.json(challenge);
  } catch (err) {
    next(err);
  }
});

router.patch("/:id", verifyToken, async (req, res, next) => {
  try {
    const doc = await Challenge.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: "Not found" });

    if (doc.createdBy && req.user.email && doc.createdBy !== req.user.email)
      return res.status(403).json({ message: "Forbidden" });

    Object.assign(doc, req.body, { updatedAt: new Date() });
    await doc.save();
    res.json(doc);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", verifyToken, async (req, res, next) => {
  try {
    const doc = await Challenge.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: "Not found" });

    if (doc.createdBy && req.user.email && doc.createdBy !== req.user.email)
      return res.status(403).json({ message: "Forbidden" });

    await doc.deleteOne();
    res.json({ message: "Deleted" });
  } catch (err) {
    next(err);
  }
});


router.post("/join/:id", verifyToken, async (req, res, next) => {
  const session = await mongoose.startSession();
  try {
    session.startTransaction();

    const challenge = await Challenge.findById(req.params.id).session(session);
    if (!challenge) {
      await session.abortTransaction();
      return res.status(404).json({ message: "Challenge not found" });
    }

    const exists = await UserChallenge.findOne({
      userId: req.user.uid,
      challengeId: challenge._id,
    }).session(session);

    if (exists) {
      await session.commitTransaction();
      return res.json({ message: "Already joined" });
    }

    const uc = new UserChallenge({
      userId: req.user.uid,
      challengeId: challenge._id,
      status: "Ongoing",
      progress: 0,
    });
    await uc.save({ session });

    challenge.participants = (challenge.participants || 0) + 1;
    await challenge.save({ session });

    await session.commitTransaction();
    res.json({ message: "Joined", userChallengeId: uc._id });
  } catch (err) {
    await session.abortTransaction();
    next(err);
  } finally {
    session.endSession();
  }
});

module.exports = router;
