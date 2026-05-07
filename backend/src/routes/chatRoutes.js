import express from "express";
import { askTutor, getChatHistory } from "../controllers/chatController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/ask", protect, askTutor);
router.get("/history", protect, getChatHistory);

export default router;
