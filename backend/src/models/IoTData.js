import mongoose from "mongoose";

const iotDataSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    deviceId: {
      type: String,
      default: "edu-band-demo"
    },
    attentionScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 72
    },
    engagementScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 75
    },
    heartRate: Number,
    posture: {
      type: String,
      enum: ["focused", "neutral", "distracted"],
      default: "focused"
    },
    sessionMinutes: {
      type: Number,
      default: 25
    },
    topic: String
  },
  { timestamps: true }
);

export default mongoose.model("IoTData", iotDataSchema);
