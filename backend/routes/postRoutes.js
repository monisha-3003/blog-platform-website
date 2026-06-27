import express from "express";
import protect from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
import { addPost, editPost, listPosts, removePost, singlePost } from "../controllers/postController.js";

const router = express.Router();

router.get("/", listPosts);
router.get("/:id", singlePost);
router.post("/", protect, upload.single("image"), addPost);
router.put("/:id", protect, upload.single("image"), editPost);
router.delete("/:id", protect, removePost);

export default router;
