import db from "../config/db.js";

export const findUserByEmail = async (email) => {
  const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0];
};

export const findUserById = async (id) => {
  const [rows] = await db.query(
    "SELECT id, name, email, created_at FROM users WHERE id = ?",
    [id]
  );
  return rows[0];
};

export const createUser = async ({ name, email, password }) => {
  const [result] = await db.query(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [name, email, password]
  );
  return result.insertId;
};

export const updateUser = async (id, { name, email, password }) => {
  if (password) {
    await db.query("UPDATE users SET name = ?, email = ?, password = ? WHERE id = ?", [
      name,
      email,
      password,
      id
    ]);
  } else {
    await db.query("UPDATE users SET name = ?, email = ? WHERE id = ?", [name, email, id]);
  }
  return findUserById(id);
};
