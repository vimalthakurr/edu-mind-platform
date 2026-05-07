import api, { unwrap } from "./api";
import { demoCourses } from "../data/demoData";

export const getCourses = async () => {
  try {
    const data = unwrap(await api.get("/courses"));
    return data.courses || demoCourses;
  } catch {
    return demoCourses;
  }
};

export const getCourseById = async (id) => {
  try {
    const data = unwrap(await api.get(`/courses/${id}`));
    return data.course || demoCourses.find((course) => course._id === id);
  } catch {
    return demoCourses.find((course) => course._id === id);
  }
};

export const addCourse = async (payload) => {
  try {
    const data = unwrap(await api.post("/courses", payload));
    return data.course;
  } catch {
    return {
      _id: `course-local-${Date.now()}`,
      ...payload,
      lessons: [],
      progress: 0,
      students: 0
    };
  }
};
