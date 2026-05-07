import mongoose from "mongoose";

const lessonSchema = new mongoose.Schema(
  {
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true
    },
    title: {
      type: String,
      required: true
    },
    order: {
      type: Number,
      default: 1
    },
    readingTime: {
      type: String,
      default: "8 min"
    },
    content: {
      type: String,
      required: true
    },
    knowledgeTags: [String],
    quizId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Quiz"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Lesson", lessonSchema);
