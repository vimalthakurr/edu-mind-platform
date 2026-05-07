import mongoose from "mongoose";

const chatHistorySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    question: {
      type: String,
      required: true
    },
    answer: {
      type: String,
      required: true
    },
    sources: [String],
    memoryContext: String
  },
  { timestamps: true }
);

export default mongoose.model("ChatHistory", chatHistorySchema);
