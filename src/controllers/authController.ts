import { User } from "#models";
import type { RequestHandler } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import {
  setAuthCookie,
  setRefreshCookie,
  signAccessToken,
  signRefreshToken,
} from "#utils";

export const register: RequestHandler = async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  const userExist = await User.exists({ email });
  if (userExist)
    throw new Error("Registration failed", { cause: { status: 400 } });

  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({
    firstName,
    lastName,
    email,
    password: hash,
  });

  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);

  setAuthCookie(res, accessToken);
  setRefreshCookie(res, refreshToken);

  const { password: _pw, ...safeUser } = user.toObject();

  res.status(201).json({ message: "Registered successfuly", user: safeUser });
};

export const login: RequestHandler = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");
  if (!user) throw new Error("Invalid credentials", { cause: { status: 401 } });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch)
    throw new Error("Invalid credentials", { cause: { status: 401 } });

  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);

  setAuthCookie(res, accessToken);
  setRefreshCookie(res, refreshToken);

  const { password: _pw, ...safeUser } = user.toObject();

  res.json({ message: "Logged in susccessfully", user: safeUser });
};

export const logout: RequestHandler = (req, res) => {
  res
    .clearCookie("accessToken")
    .clearCookie("refreshToken")
    .json({ message: "Logged out successfully" });
};

export const me: RequestHandler = async (req, res) => {
  const user = await User.findById(req.user?.id);
  if (!user) throw new Error("User not found", { cause: { status: 404 } });
  res.json(user);
};
