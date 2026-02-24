import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.json({ success: false, message: "Not Authorized Login Again" });
    }

    const token = authHeader.split(" ")[1]; // Bearer <token>

    if (!token) {
      return res.json({ success: false, message: "Not Authorized Login Again" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // FIX: Use req.user, not req.body
    req.user = { userId: decoded.id };

    next();
  } catch (error) {
    console.log(error);
    return res.json({ success: false, message: "Not Authorized Login Again" });
  }
};

export default authMiddleware;