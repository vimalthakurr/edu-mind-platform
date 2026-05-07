import api, { unwrap } from "./api";
import { demoChatHistory } from "../data/demoData";

const focusFromQuestion = (question = "") => {
  const value = question.toLowerCase();

  if (value.includes("fine") && value.includes("tuning")) return "RAG versus fine-tuning";
  if (value.includes("kendra")) return "AWS Kendra retrieval";
  if (value.includes("bedrock")) return "AWS Bedrock integration";
  if (value.includes("upload") || value.includes("document")) return "knowledge base uploads";
  if (value.includes("source") || value.includes("ground")) return "source grounding";
  if (value.includes("safe") || value.includes("privacy")) return "safe learner memory";
  if (value.includes("low") && value.includes("engagement")) return "low engagement support";
  if (value.includes("rag")) return "RAG";
  if (value.includes("mcp") || value.includes("memory")) return "MCP memory";
  if (value.includes("iot") || value.includes("engagement")) return "IoT engagement";
  if (value.includes("weak") || value.includes("quiz")) return "progress analytics";

  return "your topic";
};

const buildDemoAnswer = (question) => ({
  _id: `chat-local-${Date.now()}`,
  question,
  answer: [
    "Based on the knowledge base simulation, here is a simple step-by-step answer:",
    "",
    `1. Start with the core concept: ${focusFromQuestion(question)}.`,
    "2. Match it with trusted course notes from the demo knowledge base.",
    "3. Explain the idea in small steps using your recent doubts as memory context.",
    "4. Practice with one example, then ask for a quick quiz."
  ].join("\n"),
  sources: ["Demo Knowledge Base", "MCP Memory Simulation"],
  createdAt: new Date().toISOString()
});

export const getChatHistory = async () => {
  try {
    const data = unwrap(await api.get("/chat/history"));
    return data.history || demoChatHistory;
  } catch {
    return demoChatHistory;
  }
};

export const askTutor = async (question) => {
  try {
    const data = unwrap(await api.post("/chat/ask", { question }));
    return data.message || buildDemoAnswer(question);
  } catch {
    return buildDemoAnswer(question);
  }
};
