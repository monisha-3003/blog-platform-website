import {
  createComment,
  deleteComment,
  getCommentById,
  getCommentsByPost
} from "../models/Comment.js";

export const listComments = async (req, res) => {
  const comments = await getCommentsByPost(req.params.postId);
  res.json(comments);
};

export const addComment = async (req, res) => {
  const { post_id, comment } = req.body;

  if (!post_id || !comment) {
    return res.status(400).json({ message: "Post and comment are required" });
  }

  const newComment = await createComment({
    post_id,
    user_id: req.user.id,
    comment
  });

  res.status(201).json(newComment);
};

export const removeComment = async (req, res) => {
  const comment = await getCommentById(req.params.id);

  if (!comment) {
    return res.status(404).json({ message: "Comment not found" });
  }

  if (comment.user_id !== req.user.id) {
    return res.status(403).json({ message: "You can delete only your own comments" });
  }

  await deleteComment(req.params.id);
  res.json({ message: "Comment deleted successfully" });
};
