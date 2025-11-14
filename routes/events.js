const express = require("express");
const router = express.Router();
const Event = require("../models/Event");
const verifyToken = require("../middleware/verifyToken");

router.get("/", async (req, res, next) => {
  try {
    const limit = Number(req.query.limit) || 4;
    const now = new Date();
    const docs = await Event.find({ date: { $gte: now } })
      .sort({ date: 1 })
      .limit(limit);
    res.json(docs);
  } catch (err) {
    next(err);
  }
});

router.post("/", verifyToken, async (req, res, next) => {
  try {
    const body = req.body;
    body.organizer = req.user.email || req.user.uid;
    const doc = new Event(body);
    await doc.save();
    res.status(201).json(doc);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
