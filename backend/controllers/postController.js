import {
  createPost,
  deletePost,
  getPostById,
  getPosts,
  updatePost
} from "../models/Post.js";

export const listPosts = async (req, res) => {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.min(Number(req.query.limit) || 6, 20);
  const offset = (page - 1) * limit;

  const result = await getPosts({
    search: req.query.search || "",
    category: req.query.category || "",
    limit,
    offset
  });

  res.json({
    posts: result.posts,
    page,
    totalPages: Math.ceil(result.total / limit) || 1,
    total: result.total
  });
};

export const singlePost = async (req, res) => {
  const post = await getPostById(req.params.id);
  if (!post) {
    return res.status(404).json({ message: "Blog post not found" });
  }
  res.json(post);
};

export const addPost = async (req, res) => {
  const { title, content, category } = req.body;
  const image = req.file ? `/uploads/${req.file.filename}` : "";

  if (!title || !content || !category) {
    return res.status(400).json({ message: "Title, content and category are required" });
  }

  const post = await createPost({
    title,
    content,
    category,
    image: image || "",
    user_id: req.user.id
  });

  res.status(201).json(post);
};

export const editPost = async (req, res) => {
  const post = await getPostById(req.params.id);

  if (!post) {
    return res.status(404).json({ message: "Blog post not found" });
  }

  if (post.user_id !== req.user.id) {
    return res.status(403).json({ message: "You can edit only your own blog posts" });
  }

  const { title, content, category, existingImage } = req.body;
  const image = req.file ? `/uploads/${req.file.filename}` : existingImage || post.image || "";
  const updatedPost = await updatePost(req.params.id, {
    title,
    content,
    category,
    image: image || ""
  });

  res.json(updatedPost);
};

export const removePost = async (req, res) => {
  const post = await getPostById(req.params.id);

  if (!post) {
    return res.status(404).json({ message: "Blog post not found" });
  }

  if (post.user_id !== req.user.id) {
    return res.status(403).json({ message: "You can delete only your own blog posts" });
  }

  await deletePost(req.params.id);
  res.json({ message: "Blog post deleted successfully" });
};
