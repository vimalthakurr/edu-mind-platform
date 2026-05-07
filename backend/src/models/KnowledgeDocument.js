import mongoose from "mongoose";

const knowledgeDocumentSchema = new mongoose.Schema(
  {
    originalName: {
      type: String,
      required: true
    },
    fileName: {
      type: String,
      required: true
    },
    mimeType: String,
    size: Number,
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    tags: [String],
    status: {
      type: String,
      enum: ["uploaded", "indexed", "failed"],
      default: "uploaded"
    },
    ragSummary: String
  },
  { timestamps: true }
);

export default mongoose.model("KnowledgeDocument", knowledgeDocumentSchema);
