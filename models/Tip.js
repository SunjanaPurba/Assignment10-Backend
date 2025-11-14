const { Schema, model } = require("mongoose");

const TipSchema = new Schema({
  title: String,
  content: String,
  category: String,
  author: String,
  authorName: String,
  upvotes: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

module.exports = model("Tip", TipSchema);
