import mongoose from "mongoose";

const progressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course"
    },
    lesson: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lesson"
    },
    completedLessons: {
      type: Number,
      default: 0
    },
    totalLessons: {
      type: Number,
      default: 0
    },
    quizScores: [
      {
        topic: String,
        score: Number
      }
    ],
    weakTopics: [String],
    sessionDurationMinutes: {
      type: Number,
      default: 0
    },
    topicRevisits: {
      type: Number,
      default: 0
    },
    engagementLevel: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Progress", progressSchema);
