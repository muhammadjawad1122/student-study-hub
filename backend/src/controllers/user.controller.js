// backend/src/controllers/user.controller.js
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { User } from "../models/user.model.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

/* TOKEN */
const generateAccessToken = (user) => {
  return jwt.sign({ _id: user._id }, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: "1d",
  });
};

const getCookieOptions = () => {
  const isProd = process.env.NODE_ENV === "production";

  return {
    httpOnly: true,
    secure: isProd,                 // true on Railway (HTTPS)
    sameSite: isProd ? "none" : "lax", // cross-site cookies need "none"
    path: "/",
    maxAge: 24 * 60 * 60 * 1000,    // 1 day
  };
};

/* REGISTER */
export const registerUser = asyncHandler(async (req, res) => {
  const { fullName, email, username, password } = req.body;

  if (!fullName || !email || !username || !password) {
    throw new ApiError(400, "All fields required");
  }

  const exists = await User.findOne({ $or: [{ email }, { username }] });
  if (exists) throw new ApiError(400, "User already exists");

  const hashed = await bcrypt.hash(password, 10);

  const user = await User.create({
    fullName,
    email,
    username,
    password: hashed,
  });

  // Don't return password hash
  const safeUser = {
    _id: user._id,
    fullName: user.fullName,
    email: user.email,
    username: user.username,
  };

  res.status(201).json({ success: true, data: safeUser });
});

/* LOGIN (Email OR Username) */
export const loginUser = asyncHandler(async (req, res) => {
  const identifier = req.body.identifier || req.body.username || req.body.email;
  const { password } = req.body;

  if (!identifier || !password) {
    throw new ApiError(400, "Identifier/username/email and password are required");
  }

  const user = await User.findOne({
    $or: [{ username: identifier }, { email: identifier }],
  });

  if (!user) throw new ApiError(404, "User not found");

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new ApiError(401, "Invalid credentials");

  const token = generateAccessToken(user);

  res.cookie("accessToken", token, getCookieOptions());

  res.json({
    success: true,
    data: {
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
        fullName: user.fullName,
      },
    },
  });
});

/* LOGOUT */
export const logoutUser = asyncHandler(async (req, res) => {
  res.clearCookie("accessToken", {
    ...getCookieOptions(),
    maxAge: 0,
  });

  res.json({ success: true, message: "Logged out" });
});

/* CURRENT USER */
export const getCurrentUser = asyncHandler(async (req, res) => {
  res.json({ success: true, data: req.user });
});