require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const bodyParser = require("body-parser");
const connectDB = require("./utils/db");
const admin = require("./utils/firebaseAdmin");
const dns = require("dns");

const challengesRouter = require("./routes/challenges");
const tipsRouter = require("./routes/tips");
const eventsRouter = require("./routes/events");
const userChallengesRouter = require("./routes/userChallenges");
const statsRouter = require("./routes/stats");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);

const allowedOrigins = [
  "https://ecotrack-project.netlify.app",
  "http://localhost:5173", // Common local dev port
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.indexOf(origin) !== -1) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);
app.use(bodyParser.json());

connectDB();
console.log("MongoDB connected");

if (admin.apps.length) {
  console.log("Firebase Admin initialized");
} else {
  console.warn("Firebase Admin NOT initialized. Protected routes will fail.");
}

app.use("/api/challenges", challengesRouter);
app.use("/api/tips", tipsRouter);
app.use("/api/events", eventsRouter);
app.use("/api/userChallenges", userChallengesRouter);
app.use("/api/stats", statsRouter);
app.get("/", (req, res) =>
  res.json({ ok: true, message: "EcoTrack API running" })
);

app.use((err, req, res, next) => {
  console.error("Global Error:", err);
  res
    .status(err.status || 500)
    .json({ message: err.message || "Internal Server Error" });
});

if (process.env.NODE_ENV !== "production") {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
