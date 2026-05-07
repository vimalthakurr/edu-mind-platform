const pickFocus = (question = "") => {
  const lowerQuestion = question.toLowerCase();

  if (lowerQuestion.includes("fine") && lowerQuestion.includes("tuning")) {
    return "RAG versus fine-tuning";
  }
  if (lowerQuestion.includes("kendra")) return "AWS Kendra retrieval";
  if (lowerQuestion.includes("bedrock")) return "AWS Bedrock integration";
  if (lowerQuestion.includes("upload") || lowerQuestion.includes("document")) {
    return "knowledge base uploads";
  }
  if (lowerQuestion.includes("source") || lowerQuestion.includes("ground")) {
    return "source grounding";
  }
  if (lowerQuestion.includes("safe") || lowerQuestion.includes("privacy")) {
    return "safe learner memory";
  }
  if (lowerQuestion.includes("low") && lowerQuestion.includes("engagement")) {
    return "low engagement support";
  }
  if (lowerQuestion.includes("rag")) return "RAG";
  if (lowerQuestion.includes("mcp") || lowerQuestion.includes("memory")) return "MCP memory";
  if (lowerQuestion.includes("iot") || lowerQuestion.includes("engagement")) return "IoT engagement";
  if (lowerQuestion.includes("progress") || lowerQuestion.includes("weak")) return "progress analytics";

  return "the topic";
};

export const generateTutorAnswer = async ({ question, snippets, memoryContext }) => {
  const focus = pickFocus(question);
  const sourceList = snippets.map((snippet) => snippet.source).join(", ");
  const weakTopicHint = memoryContext?.weakTopics?.length
    ? `I will also keep your weak topics in mind: ${memoryContext.weakTopics.join(", ")}.`
    : "I will adapt the explanation as you ask more doubts.";

  return [
    `Based on the knowledge base simulation (${sourceList}), here is a simple step-by-step answer:`,
    "",
    `1. Identify the core idea: ${focus} helps Edu_Mind personalize and verify learning support.`,
    "2. Connect it to learning: the platform checks trusted content, remembers recent doubts, and tracks engagement signals before recommending what to study next.",
    `3. Apply it to your question: ${snippets[0]?.text || "the simulated knowledge base provides a grounded starting point."}`,
    `4. Next step: try explaining ${focus} in your own words, then ask me for a quick quiz or analogy.`,
    "",
    weakTopicHint
  ].join("\n");
};

export const buildBedrockPlaceholder = () => ({
  provider: "AWS Bedrock",
  status: "placeholder",
  nextStep:
    "Swap generateTutorAnswer with a Bedrock model invocation or Bedrock Agent call."
});
