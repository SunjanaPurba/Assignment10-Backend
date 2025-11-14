const { Schema, model } = require("mongoose");

const EventSchema = new Schema({
  title: String,
  description: String,
  date: Date,
  location: String,
  organizer: String,
  maxParticipants: Number,
  currentParticipants: { type: Number, default: 0 },
});

module.exports = model("Event", EventSchema);
