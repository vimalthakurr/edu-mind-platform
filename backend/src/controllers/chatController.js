import mongoose from "mongoose";
import ChatHistory from "../models/ChatHistory.js";
import KnowledgeDocument from "../models/KnowledgeDocument.js";
import { isDbConnected } from "../config/db.js";
import { demoProgress } from "../utils/demoData.js";
import { successResponse } from "../utils/apiResponse.js";
import { retrieveKnowledgeSnippets } from "../services/ragService.js";
import { buildMemoryContext } from "../services/mcpMemoryService.js";
import { generateTutorAnswer } from "../services/llmService.js";

const demoChatHistory = [
  {
    _id: "chat-demo-1",
    question: "How does RAG reduce hallucination?",
    answer:
      "RAG first retrieves trusted content, then asks the AI to answer using that content. This makes the response more grounded.",
    sources: ["RAG Foundations Notes"],
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString()
  }
];

const canPersistForUser = (userId) =>
  isDbConnected() && mongoose.isValidObjectId(userId) && !String(userId).startsWith("demo-");

const getHistoryForUser = async (userId) => {
  if (canPersistForUser(userId)) {
    return ChatHistory.find({ user: userId }).sort({ createdAt: 1 }).lean();
  }

  return demoChatHistory;
};

export const askTutor = async (req, res, next) => {
  try {
    const { question } = req.body;
    const userId = req.user?._id;

    if (!question) {
      res.status(400);
      throw new Error("Question is required");
    }

    const previousHistory = await getHistoryForUser(userId);
    const uploadedDocuments = canPersistForUser(userId)
      ? await KnowledgeDocument.find({ uploadedBy: userId }).sort({ createdAt: -1 }).lean()
      : [];

    const memoryContext = buildMemoryContext(previousHistory, demoProgress);
    const snippets = await retrieveKnowledgeSnippets(question, uploadedDocuments);
    const answer = await generateTutorAnswer({ question, snippets, memoryContext });

    const chatItem = {
      _id: `chat-${Date.now()}`,
      question,
      answer,
      sources: snippets.map((snippet) => snippet.source),
      memoryContext: memoryContext.summary,
      createdAt: new Date().toISOString()
    };

    if (canPersistForUser(userId)) {
      const createdChat = await ChatHistory.create({
        user: userId,
        question,
        answer,
        sources: chatItem.sources,
        memoryContext: memoryContext.summary
      });
      chatItem._id = createdChat._id;
      chatItem.createdAt = createdChat.createdAt;
    } else {
      demoChatHistory.push(chatItem);
    }

    return successResponse(res, "AI tutor response generated", {
      message: chatItem,
      rag: {
        mode: "simulation",
        snippets
      },
      memory: memoryContext
    });
  } catch (error) {
    next(error);
  }
};

export const getChatHistory = async (req, res, next) => {
  try {
    const history = await getHistoryForUser(req.user?._id);
    return successResponse(res, "Chat history fetched", { history });
  } catch (error) {
    next(error);
  }
};
