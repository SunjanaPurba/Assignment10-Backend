const { Schema, model } = require("mongoose");

const ChallengeSchema = new Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  description: { type: String },
  duration: { type: Number, default: 7 },
  target: { type: String },
  participants: { type: Number, default: 0 },
  impactMetric: { type: String },
  createdBy: { type: String },
  startDate: { type: Date },
  endDate: { type: Date },
  imageUrl: { type: String },
  featured: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date },
});

module.exports = model("Challenge", ChallengeSchema);
