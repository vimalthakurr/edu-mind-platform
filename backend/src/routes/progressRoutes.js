import express from "express";
import { getProgress, saveProgress } from "../controllers/progressController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getProgress);
router.post("/", protect, saveProgress);

export default router;
