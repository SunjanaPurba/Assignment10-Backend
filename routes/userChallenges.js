const express = require("express");
const router = express.Router();
const UserChallenge = require("../models/UserChallenge");
const Challenge = require("../models/Challenge");
const verifyToken = require("../middleware/verifyToken");

router.get("/", verifyToken, async (req, res, next) => {
  try {
    const userId = req.query.userId || req.user.uid;
    const docs = await UserChallenge.find({ userId }).populate("challengeId");
    const mapped = docs.map((d) => ({
      _id: d._id,
      userId: d.userId,
      challengeId: d.challengeId._id,
      challengeTitle: d.challengeId.title,
      status: d.status,
      progress: d.progress,
      joinDate: d.joinDate,
    }));
    res.json(mapped);
  } catch (err) {
    next(err);
  }
});
router.post("/", verifyToken, async (req, res, next) => {
  try {
    const { challengeId } = req.body;
    const userId = req.user.uid;

    const challenge = await Challenge.findById(challengeId);
    if (!challenge)
      return res.status(404).json({ message: "Challenge not found" });

    const exists = await UserChallenge.findOne({ userId, challengeId });
    if (exists) return res.status(400).json({ message: "Already joined" });

    const uc = new UserChallenge({ userId, challengeId });
    await uc.save();

    res.status(201).json(uc);
  } catch (err) {
    next(err);
  }
});

router.patch("/:id", verifyToken, async (req, res, next) => {
  try {
    const doc = await UserChallenge.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: "Not found" });
    if (doc.userId !== req.user.uid)
      return res.status(403).json({ message: "Forbidden" });

    const { progress } = req.body;
    doc.progress = progress;
    if (progress >= 100) doc.status = "Finished";
    doc.lastUpdated = new Date();
    await doc.save();

    res.json(doc);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", verifyToken, async (req, res, next) => {
  try {
    const doc = await UserChallenge.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: "Not found" });
    if (doc.userId !== req.user.uid)
      return res.status(403).json({ message: "Forbidden" });

    await doc.deleteOne();
    res.json({ message: "Challenge unjoined" });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
