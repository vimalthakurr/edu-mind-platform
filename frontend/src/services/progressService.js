import api, { unwrap } from "./api";
import { demoProgress } from "../data/demoData";

export const getProgress = async () => {
  try {
    const data = unwrap(await api.get("/progress"));
    return {
      progress: data.progress || demoProgress,
      recommendations: data.recommendations || {
        recommendedTopics: demoProgress.recommendedTopics
      }
    };
  } catch {
    return {
      progress: demoProgress,
      recommendations: {
        recommendedTopics: demoProgress.recommendedTopics
      }
    };
  }
};

export const saveProgress = async (payload) => {
  try {
    const data = unwrap(await api.post("/progress", payload));
    return data.progress || { ...demoProgress, ...payload };
  } catch {
    return { ...demoProgress, ...payload };
  }
};
