import express from "express";
import protect from "../middleware/authMiddleware.js";
import { addComment, listComments, removeComment } from "../controllers/commentController.js";

const router = express.Router();

router.get("/:postId", listComments);
router.post("/", protect, addComment);
router.delete("/:id", protect, removeComment);

export default router;
