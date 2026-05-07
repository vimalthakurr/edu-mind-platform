import mongoose from "mongoose";
import IoTData from "../models/IoTData.js";
import { isDbConnected } from "../config/db.js";
import { demoIotData } from "../utils/demoData.js";
import { successResponse } from "../utils/apiResponse.js";

let demoIotState = [...demoIotData];

const canPersistForUser = (userId) =>
  isDbConnected() && mongoose.isValidObjectId(userId) && !String(userId).startsWith("demo-");

const round = (value) => Math.round(value * 10) / 10;

const buildAnalytics = (records) => {
  const safeRecords = records.length ? records : demoIotData;
  const average = (field) =>
    round(safeRecords.reduce((total, record) => total + Number(record[field] || 0), 0) / safeRecords.length);

  const focusedSessions = safeRecords.filter((record) => record.posture === "focused").length;
  const latestRecord = safeRecords[0];

  return {
    totalSessions: safeRecords.length,
    averageAttention: average("attentionScore"),
    averageEngagement: average("engagementScore"),
    averageSessionMinutes: average("sessionMinutes"),
    focusedSessionRate: round((focusedSessions / safeRecords.length) * 100),
    latestTopic: latestRecord?.topic || "RAG",
    trend:
      average("engagementScore") >= 75
        ? "Engagement is strong"
        : "Engagement needs support"
  };
};

export const saveIotData = async (req, res, next) => {
  try {
    const userId = req.user?._id;
    const payload = {
      deviceId: req.body.deviceId || "edu-band-demo",
      attentionScore: Number(req.body.attentionScore ?? 74),
      engagementScore: Number(req.body.engagementScore ?? 76),
      heartRate: Number(req.body.heartRate ?? 80),
      posture: req.body.posture || "focused",
      sessionMinutes: Number(req.body.sessionMinutes ?? 25),
      topic: req.body.topic || "RAG"
    };

    if (canPersistForUser(userId)) {
      const record = await IoTData.create({ ...payload, user: userId });
      return successResponse(res, "IoT engagement data saved", { record }, 201);
    }

    const record = {
      _id: `iot-${Date.now()}`,
      ...payload,
      createdAt: new Date().toISOString()
    };
    demoIotState.unshift(record);

    return successResponse(res, "IoT engagement data saved to demo memory", { record }, 201);
  } catch (error) {
    next(error);
  }
};

export const getIotAnalytics = async (req, res, next) => {
  try {
    const userId = req.user?._id;
    let records = demoIotState;

    if (canPersistForUser(userId)) {
      records = await IoTData.find({ user: userId }).sort({ createdAt: -1 }).lean();
    }

    return successResponse(res, "IoT engagement analytics fetched", {
      analytics: buildAnalytics(records),
      records
    });
  } catch (error) {
    next(error);
  }
};
