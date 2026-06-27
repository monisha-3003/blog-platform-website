import bcrypt from "bcryptjs";
import { findUserByEmail, findUserById, updateUser } from "../models/User.js";
import { getDashboardStats } from "../models/Post.js";

export const getProfile = async (req, res) => {
  const user = await findUserById(req.user.id);
  res.json(user);
};

export const updateProfile = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name and email are required" });
  }

  const emailOwner = await findUserByEmail(email);
  if (emailOwner && emailOwner.id !== req.user.id) {
    return res.status(409).json({ message: "Email is already used by another account" });
  }

  const hashedPassword = password ? await bcrypt.hash(password, 10) : null;
  const user = await updateUser(req.user.id, { name, email, password: hashedPassword });
  res.json(user);
};

export const dashboard = async (req, res) => {
  const stats = await getDashboardStats(req.user.id);
  res.json(stats);
};
