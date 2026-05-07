import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: true
    },
    role: {
      type: String,
      enum: ["student", "admin"],
      default: "student"
    },
    learningProfile: {
      grade: String,
      interests: [String],
      weakTopics: [String],
      preferredLearningStyle: {
        type: String,
        default: "step-by-step"
      }
    }
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
