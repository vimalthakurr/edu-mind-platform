import express from "express";
import { getIotAnalytics, saveIotData } from "../controllers/iotController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, saveIotData);
router.get("/analytics", protect, getIotAnalytics);

export default router;
