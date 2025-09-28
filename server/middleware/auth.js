import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  let token = req.headers.authorization;

  if (!token) {
    return res.json({ success: false, message: "not authorized" });
  }

  try {
    // Nếu token có dạng "Bearer <token>" thì tách ra
    if (token.startsWith("Bearer ")) {
      token = token.split(" ")[1];
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);  // ✅ verify đúng
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res.json({ success: false, message: "User not found" });
    }

    next();
  } catch (error) {
    return res.json({ success: false, message: "not authorized" });
  }
};
