import mongoose from "mongoose";
import Course from "../models/Course.js";
import Lesson from "../models/Lesson.js";
import { isDbConnected } from "../config/db.js";
import { demoCourses } from "../utils/demoData.js";
import { successResponse, errorResponse } from "../utils/apiResponse.js";

const findDemoCourse = (id) => demoCourses.find((course) => course._id === id);

export const getCourses = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const courses = await Course.find({ isPublished: true }).lean();
      if (courses.length) {
        return successResponse(res, "Courses fetched", { courses });
      }
    }

    return successResponse(res, "Demo courses fetched", { courses: demoCourses });
  } catch (error) {
    next(error);
  }
};

export const getCourseById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const demoCourse = findDemoCourse(id);

    if (demoCourse) {
      return successResponse(res, "Demo course fetched", { course: demoCourse });
    }

    if (isDbConnected() && mongoose.isValidObjectId(id)) {
      const course = await Course.findById(id).lean();
      if (!course) {
        return errorResponse(res, "Course not found", 404);
      }

      const lessons = await Lesson.find({ course: id }).sort({ order: 1 }).lean();
      return successResponse(res, "Course fetched", { course: { ...course, lessons } });
    }

    return errorResponse(res, "Course not found", 404);
  } catch (error) {
    next(error);
  }
};

export const addCourse = async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      const course = {
        _id: `course-demo-${Date.now()}`,
        ...req.body,
        lessons: []
      };
      demoCourses.unshift(course);
      return successResponse(res, "Course added to demo memory", { course }, 201);
    }

    const course = await Course.create(req.body);
    return successResponse(res, "Course added", { course }, 201);
  } catch (error) {
    next(error);
  }
};
