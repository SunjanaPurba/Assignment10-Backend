const mongoose = require("mongoose");

module.exports = function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error("MONGO_URI not set");
  mongoose
    .connect(uri, { dbName: "ecotrack" })
    .then(() => console.log("MongoDB connected"))
    .catch((err) => {
      console.error("MongoDB connect error", err);
      process.exit(1);
    });
};
