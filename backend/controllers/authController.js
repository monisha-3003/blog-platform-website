import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { createUser, findUserByEmail, findUserById } from "../models/User.js";

const createToken = (user) =>
  jwt.sign({ id: user.id, name: user.name, email: user.email }, process.env.JWT_SECRET || "fallback_secret", {
    expiresIn: "7d"
  });

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email and password are required" });
  }

  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    return res.status(409).json({ message: "Email is already registered" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const userId = await createUser({ name, email, password: hashedPassword });
  const user = await findUserById(userId);

  res.status(201).json({ user, token: createToken(user) });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const user = await findUserByEmail(email);
  if (!user) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const safeUser = { id: user.id, name: user.name, email: user.email, created_at: user.created_at };
  res.json({ user: safeUser, token: createToken(safeUser) });
};
