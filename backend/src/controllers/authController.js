import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { isDbConnected } from "../config/db.js";
import generateToken from "../utils/generateToken.js";
import { successResponse, errorResponse } from "../utils/apiResponse.js";

const demoUsers = [];

const sanitizeUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  role: user.role || "student"
});

export const signup = async (req, res, next) => {
  try {
    const { name, email, password, role = "student" } = req.body;

    if (!name || !email || !password) {
      return errorResponse(res, "Name, email, and password are required", 400);
    }

    if (isDbConnected()) {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return errorResponse(res, "User already exists", 409);
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await User.create({ name, email, password: hashedPassword, role });

      return successResponse(
        res,
        "Signup successful",
        {
          user: sanitizeUser(user),
          token: generateToken(user._id)
        },
        201
      );
    }

    const existingDemoUser = demoUsers.find((user) => user.email === email);
    if (existingDemoUser) {
      return errorResponse(res, "User already exists in demo memory", 409);
    }

    const demoUser = {
      _id: `demo-${Date.now()}`,
      name,
      email,
      role,
      password: await bcrypt.hash(password, 10)
    };
    demoUsers.push(demoUser);

    return successResponse(
      res,
      "Signup successful using demo memory",
      {
        user: sanitizeUser(demoUser),
        token: generateToken(demoUser._id)
      },
      201
    );
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return errorResponse(res, "Email and password are required", 400);
    }

    if (isDbConnected()) {
      const user = await User.findOne({ email });
      if (!user) {
        return errorResponse(res, "Invalid email or password", 401);
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return errorResponse(res, "Invalid email or password", 401);
      }

      return successResponse(res, "Login successful", {
        user: sanitizeUser(user),
        token: generateToken(user._id)
      });
    }

    let demoUser = demoUsers.find((user) => user.email === email);

    if (!demoUser && email === "demo@edumind.ai" && password === "demo123") {
      demoUser = {
        _id: "demo-student",
        name: "Demo Student",
        email: "demo@edumind.ai",
        role: "student",
        password: await bcrypt.hash("demo123", 10)
      };
      demoUsers.push(demoUser);
    }

    if (!demoUser) {
      return errorResponse(res, "Invalid email or password", 401);
    }

    const isMatch = await bcrypt.compare(password, demoUser.password);
    if (!isMatch) {
      return errorResponse(res, "Invalid email or password", 401);
    }

    return successResponse(res, "Login successful using demo memory", {
      user: sanitizeUser(demoUser),
      token: generateToken(demoUser._id)
    });
  } catch (error) {
    next(error);
  }
};
