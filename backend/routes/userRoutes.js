import express from "express";
import protect from "../middleware/authMiddleware.js";
import { dashboard, getProfile, updateProfile } from "../controllers/userController.js";

const router = express.Router();

router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);
router.get("/dashboard", protect, dashboard);

export default router;
