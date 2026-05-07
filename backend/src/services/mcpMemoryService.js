export const buildMemoryContext = (chatHistory = [], progress = null) => {
  const recentDoubts = chatHistory.slice(-3).map((item) => item.question);
  const weakTopics = progress?.weakTopics || ["RAG evaluation", "IoT engagement"];

  return {
    style: "simple step-by-step tutoring",
    recentDoubts,
    weakTopics,
    summary: recentDoubts.length
      ? `Learner recently asked about: ${recentDoubts.join("; ")}.`
      : "No prior chat memory yet. Use a friendly beginner explanation."
  };
};

export const buildMcpPlaceholder = () => ({
  protocol: "MCP-style memory",
  status: "simulated",
  nextStep:
    "Expose memory as a typed context resource when integrating with a real MCP server."
});
