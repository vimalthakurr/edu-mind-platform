import mongoose from "mongoose";
import Progress from "../models/Progress.js";
import { isDbConnected } from "../config/db.js";
import { demoProgress } from "../utils/demoData.js";
import { successResponse } from "../utils/apiResponse.js";
import { buildRecommendations } from "../services/recommendationService.js";

let demoProgressState = { ...demoProgress };

const canPersistForUser = (userId) =>
  isDbConnected() && mongoose.isValidObjectId(userId) && !String(userId).startsWith("demo-");

export const getProgress = async (req, res, next) => {
  try {
    const userId = req.user?._id;

    if (canPersistForUser(userId)) {
      const progress = await Progress.findOne({ user: userId }).sort({ updatedAt: -1 }).lean();
      if (progress) {
        return successResponse(res, "Progress fetched", {
          progress,
          recommendations: buildRecommendations(progress)
        });
      }
    }

    return successResponse(res, "Demo progress fetched", {
      progress: demoProgressState,
      recommendations: buildRecommendations(demoProgressState)
    });
  } catch (error) {
    next(error);
  }
};

export const saveProgress = async (req, res, next) => {
  try {
    const userId = req.user?._id;
    const payload = req.body;

    if (canPersistForUser(userId)) {
      const progress = await Progress.findOneAndUpdate(
        { user: userId },
        { ...payload, user: userId },
        { new: true, upsert: true, setDefaultsOnInsert: true }
      );

      return successResponse(res, "Progress saved", {
        progress,
        recommendations: buildRecommendations(progress)
      });
    }

    demoProgressState = {
      ...demoProgressState,
      ...payload
    };

    return successResponse(res, "Progress saved to demo memory", {
      progress: demoProgressState,
      recommendations: buildRecommendations(demoProgressState)
    });
  } catch (error) {
    next(error);
  }
};
