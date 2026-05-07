import express from "express";
import { addCourse, getCourseById, getCourses } from "../controllers/courseController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getCourses);
router.post("/", protect, addCourse);
router.get("/:id", getCourseById);

export default router;
