const { Schema, model } = require("mongoose");

const UserChallengeSchema = new Schema(
  {
    userId: { type: String, required: true },
    challengeId: {
      type: Schema.Types.ObjectId,
      ref: "Challenge",
      required: true,
    },
    status: {
      type: String,
      enum: ["Not Started", "Ongoing", "Finished"],
      default: "Not Started",
    },
    progress: { type: Number, default: 0 },
    joinDate: { type: Date, default: Date.now },
    lastUpdated: { type: Date },
  },
  { timestamps: true }
);

UserChallengeSchema.index({ userId: 1, challengeId: 1 }, { unique: true });

module.exports = model("UserChallenge", UserChallengeSchema);
