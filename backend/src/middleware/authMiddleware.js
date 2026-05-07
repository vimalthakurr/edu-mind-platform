import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { isDbConnected } from "../config/db.js";
import { errorResponse } from "../utils/apiResponse.js";

export const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return errorResponse(res, "Authentication token missing", 401);
  }

  try {
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "edu_mind_secret_key");

    if (isDbConnected() && !String(decoded.id).startsWith("demo-")) {
      const user = await User.findById(decoded.id).select("-password");
      if (!user) {
        return errorResponse(res, "User not found", 401);
      }
      req.user = user;
    } else {
      req.user = {
        _id: decoded.id,
        name: decoded.name || "Demo Student",
        email: decoded.email || "demo@edumind.ai",
        role: decoded.role || "student"
      };
    }

    next();
  } catch (error) {
    return errorResponse(res, "Invalid or expired token", 401);
  }
};

export const adminOnly = (req, res, next) => {
  if (req.user?.role !== "admin") {
    return errorResponse(res, "Admin access required", 403);
  }

  next();
};
