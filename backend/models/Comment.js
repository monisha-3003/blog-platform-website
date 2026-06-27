import db from "../config/db.js";

export const getCommentsByPost = async (postId) => {
  const [rows] = await db.query(
    `SELECT c.*, u.name AS author
     FROM comments c
     JOIN users u ON c.user_id = u.id
     WHERE c.post_id = ?
     ORDER BY c.created_at DESC`,
    [postId]
  );
  return rows;
};

export const createComment = async ({ post_id, user_id, comment }) => {
  const [result] = await db.query(
    "INSERT INTO comments (post_id, user_id, comment) VALUES (?, ?, ?)",
    [post_id, user_id, comment]
  );
  const [rows] = await db.query(
    `SELECT c.*, u.name AS author
     FROM comments c
     JOIN users u ON c.user_id = u.id
     WHERE c.id = ?`,
    [result.insertId]
  );
  return rows[0];
};

export const getCommentById = async (id) => {
  const [rows] = await db.query("SELECT * FROM comments WHERE id = ?", [id]);
  return rows[0];
};

export const deleteComment = async (id) => {
  await db.query("DELETE FROM comments WHERE id = ?", [id]);
};
