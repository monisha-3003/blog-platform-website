import db from "../config/db.js";

export const getPosts = async ({ search = "", category = "", limit = 6, offset = 0 }) => {
  const values = [];
  let where = "WHERE 1 = 1";

  if (search) {
    where += " AND (p.title LIKE ? OR p.content LIKE ?)";
    values.push(`%${search}%`, `%${search}%`);
  }

  if (category) {
    where += " AND p.category = ?";
    values.push(category);
  }

  const [posts] = await db.query(
    `SELECT p.*, u.name AS author,
      (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id) AS comment_count
     FROM posts p
     JOIN users u ON p.user_id = u.id
     ${where}
     ORDER BY p.created_at DESC
     LIMIT ? OFFSET ?`,
    [...values, Number(limit), Number(offset)]
  );

  const [countRows] = await db.query(`SELECT COUNT(*) AS total FROM posts p ${where}`, values);
  return { posts, total: countRows[0].total };
};

export const getPostById = async (id) => {
  const [rows] = await db.query(
    `SELECT p.*, u.name AS author
     FROM posts p
     JOIN users u ON p.user_id = u.id
     WHERE p.id = ?`,
    [id]
  );
  return rows[0];
};

export const createPost = async ({ title, content, category, image, user_id }) => {
  const [result] = await db.query(
    "INSERT INTO posts (title, content, category, image, user_id) VALUES (?, ?, ?, ?, ?)",
    [title, content, category, image, user_id]
  );
  return getPostById(result.insertId);
};

export const updatePost = async (id, { title, content, category, image }) => {
  await db.query(
    "UPDATE posts SET title = ?, content = ?, category = ?, image = ? WHERE id = ?",
    [title, content, category, image, id]
  );
  return getPostById(id);
};

export const deletePost = async (id) => {
  await db.query("DELETE FROM posts WHERE id = ?", [id]);
};

export const getDashboardStats = async (userId) => {
  const [[blogRows], [commentRows], [posts]] = await Promise.all([
    db.query("SELECT COUNT(*) AS totalBlogs FROM posts WHERE user_id = ?", [userId]),
    db.query("SELECT COUNT(*) AS totalComments FROM comments WHERE user_id = ?", [userId]),
    db.query(
      `SELECT p.*, u.name AS author,
        (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id) AS comment_count
       FROM posts p
       JOIN users u ON p.user_id = u.id
       WHERE p.user_id = ?
       ORDER BY p.created_at DESC`,
      [userId]
    )
  ]);

  return {
    totalBlogs: blogRows[0].totalBlogs,
    totalComments: commentRows[0].totalComments,
    posts
  };
};
