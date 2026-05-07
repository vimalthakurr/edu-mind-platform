import { demoKnowledgeSnippets } from "../utils/demoData.js";

const normalize = (value = "") => value.toLowerCase();

const tokenize = (value = "") => normalize(value).split(/\W+/).filter(Boolean);

export const retrieveKnowledgeSnippets = async (question = "", uploadedDocuments = []) => {
  const query = normalize(question);
  const queryTokens = tokenize(question);

  const scoredSnippets = demoKnowledgeSnippets
    .map((snippet) => {
      const keywordText = (snippet.keywords || []).join(" ");
      const questionText = (snippet.questions || []).join(" ");
      const haystack = normalize(`${snippet.topic} ${snippet.text} ${keywordText} ${questionText}`);
      const tokenScore = queryTokens.reduce(
        (total, token) => total + (haystack.includes(token) ? 1 : 0),
        0
      );
      const phraseScore = [...(snippet.questions || []), ...(snippet.keywords || [])].reduce(
        (total, phrase) => total + (query.includes(normalize(phrase)) ? 3 : 0),
        0
      );
      const score = tokenScore + phraseScore;

      return { ...snippet, score };
    })
    .sort((a, b) => b.score - a.score);

  const bestSnippets = scoredSnippets.filter((snippet) => snippet.score > 0).slice(0, 2);
  const fallbackSnippets = bestSnippets.length ? bestSnippets : demoKnowledgeSnippets.slice(0, 2);

  const documentSnippets = uploadedDocuments.slice(0, 2).map((document) => ({
    source: document.originalName,
    topic: "Uploaded Knowledge",
    text: document.ragSummary || "Uploaded document is available for future RAG indexing.",
    score: 1
  }));

  return [...fallbackSnippets, ...documentSnippets];
};

export const buildKendraPlaceholder = () => ({
  provider: "AWS Kendra",
  status: "placeholder",
  nextStep:
    "Replace retrieveKnowledgeSnippets with Kendra Retrieve API calls using KENDRA_INDEX_ID."
});
