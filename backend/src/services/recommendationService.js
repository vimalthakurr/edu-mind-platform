export const buildRecommendations = (progress = {}) => {
  const weakTopics = progress.weakTopics?.length
    ? progress.weakTopics
    : ["RAG source grounding", "IoT attention trends"];

  return {
    recommendedTopics: weakTopics.map((topic) => `Review ${topic}`),
    studyPlan: [
      "Read one short lesson",
      "Ask the AI tutor one doubt",
      "Complete a 5-question quiz",
      "Check engagement analytics after the session"
    ],
    confidenceMessage:
      progress.engagementLevel === "Low"
        ? "Take a short break, then revisit one weak topic."
        : "You are ready for a focused practice session."
  };
};
