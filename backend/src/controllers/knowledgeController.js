import mongoose from "mongoose";
import KnowledgeDocument from "../models/KnowledgeDocument.js";
import { isDbConnected } from "../config/db.js";
import { successResponse, errorResponse } from "../utils/apiResponse.js";

const demoDocuments = [
  {
    _id: "doc-demo-1",
    originalName: "RAG Foundations Notes.pdf",
    fileName: "rag-foundations-demo.pdf",
    mimeType: "application/pdf",
    size: 284000,
    tags: ["RAG", "Verified Answers"],
    status: "indexed",
    ragSummary: "Explains retrieval augmented generation for classroom tutoring.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString()
  },
  {
    _id: "doc-demo-2",
    originalName: "IoT Engagement Primer.docx",
    fileName: "iot-engagement-demo.docx",
    mimeType:
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    size: 146000,
    tags: ["IoT", "Analytics"],
    status: "indexed",
    ragSummary: "Defines attention score, posture state, and engagement trends.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString()
  }
];

const canPersistForUser = (userId) =>
  isDbConnected() && mongoose.isValidObjectId(userId) && !String(userId).startsWith("demo-");

export const uploadDocument = async (req, res, next) => {
  try {
    if (!req.file) {
      return errorResponse(res, "Document file is required", 400);
    }

    const userId = req.user?._id;
    const tags = req.body.tags
      ? req.body.tags.split(",").map((tag) => tag.trim()).filter(Boolean)
      : [];

    const documentPayload = {
      originalName: req.file.originalname,
      fileName: req.file.filename,
      mimeType: req.file.mimetype,
      size: req.file.size,
      tags,
      status: "indexed",
      ragSummary:
        "Demo RAG summary generated. Replace with a real parser and Kendra ingestion pipeline later."
    };

    if (canPersistForUser(userId)) {
      const document = await KnowledgeDocument.create({
        ...documentPayload,
        uploadedBy: userId
      });

      return successResponse(res, "Document uploaded and indexed in simulation", { document }, 201);
    }

    const demoDocument = {
      _id: `doc-${Date.now()}`,
      ...documentPayload,
      createdAt: new Date().toISOString()
    };
    demoDocuments.unshift(demoDocument);

    return successResponse(
      res,
      "Document uploaded and indexed in demo memory",
      { document: demoDocument },
      201
    );
  } catch (error) {
    next(error);
  }
};

export const getDocuments = async (req, res, next) => {
  try {
    const userId = req.user?._id;

    if (canPersistForUser(userId)) {
      const documents = await KnowledgeDocument.find({ uploadedBy: userId })
        .sort({ createdAt: -1 })
        .lean();

      return successResponse(res, "Knowledge documents fetched", { documents });
    }

    return successResponse(res, "Demo knowledge documents fetched", { documents: demoDocuments });
  } catch (error) {
    next(error);
  }
};
