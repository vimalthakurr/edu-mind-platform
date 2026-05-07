import mongoose from "mongoose";

const quizQuestionSchema = new mongoose.Schema(
  {
    question: String,
    options: [String],
    correctAnswer: String,
    explanation: String
  },
  { _id: false }
);

const quizSchema = new mongoose.Schema(
  {
    lesson: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lesson"
    },
    title: {
      type: String,
      required: true
    },
    questions: [quizQuestionSchema],
    passingScore: {
      type: Number,
      default: 70
    }
  },
  { timestamps: true }
);

export default mongoose.model("Quiz", quizSchema);
