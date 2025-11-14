const express = require("express");
const router = express.Router();
const Tip = require("../models/Tip");
const verifyToken = require("../middleware/verifyToken");

router.get("/", async (req, res, next) => {
  try {
    const limit = Number(req.query.limit) || 5;
    const docs = await Tip.find().sort({ createdAt: -1 }).limit(limit);
    res.json(docs);
  } catch (err) {
    next(err);
  }
});

router.post("/", verifyToken, async (req, res, next) => {
  try {
    const body = req.body;
    body.author = req.user.email || req.user.uid;
    const doc = new Tip(body);
    await doc.save();
    res.status(201).json(doc);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
