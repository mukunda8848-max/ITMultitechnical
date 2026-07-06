const jwt = require("jsonwebtoken");

function protect(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ success: false, message: "Not authorized, no token" });
  }

  const token = authHeader.split(" ")[1]; // "Bearer <token>" -> just the token part

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = decoded; // attach admin info to the request for later use
    next(); // token valid — let the request continue to the actual route
  } catch (error) {
    return res.status(401).json({ success: false, message: "Not authorized, invalid token" });
  }
}

module.exports = protect;