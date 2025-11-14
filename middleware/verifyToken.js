const admin = require("../utils/firebaseAdmin");

module.exports = async function verifyToken(req, res, next) {
  const header = req.headers.authorization || "";
  console.log("Auth header:", header);

  if (!header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const token = header.split(" ")[1]?.trim();

  try {
    const decoded = await admin.auth().verifyIdToken(token);
    console.log("Decoded token:", decoded);
    req.user = decoded;
    next();
  } catch (err) {
    console.error("Token verify failed:", err);
    res.status(401).json({ message: "Invalid token" });
  }
};
