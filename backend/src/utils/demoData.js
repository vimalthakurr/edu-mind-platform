export const demoCourses = [
  {
    _id: "course-rag-foundations",
    title: "RAG Foundations for Smart Learning",
    description:
      "Learn how retrieval augmented generation helps AI tutors answer from verified educational material.",
    category: "AI Literacy",
    level: "Beginner",
    duration: "3 weeks",
    coverImage:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    instructor: "Dr. Asha Raman",
    topics: ["RAG", "Knowledge Base", "Source Grounding"],
    progress: 68,
    lessons: [
      {
        _id: "lesson-rag-1",
        title: "What is RAG?",
        readingTime: "7 min",
        content:
          "Retrieval augmented generation combines a search system with a language model. First, trusted documents are searched for relevant passages. Then the AI uses those passages to produce an answer. This reduces hallucination because the answer is grounded in the knowledge base.",
        knowledgeTags: ["RAG", "AI Tutor"]
      },
      {
        _id: "lesson-rag-2",
        title: "Building Verified Answers",
        readingTime: "9 min",
        content:
          "A verified answer should cite the source concept, explain the idea in simple language, and avoid guessing when the knowledge base is incomplete. Edu_Mind simulates this workflow so a real AWS Kendra index can be added later.",
        knowledgeTags: ["Kendra", "Verified Content"]
      }
    ]
  },
  {
    _id: "course-mcp-memory",
    title: "MCP-Style Learning Memory",
    description:
      "Understand how structured memory can personalize tutoring based on prior doubts, weak topics, and goals.",
    category: "Personalization",
    level: "Intermediate",
    duration: "4 weeks",
    coverImage:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    instructor: "Prof. Neel Kapoor",
    topics: ["MCP Memory", "Learning Profiles", "Context"],
    progress: 45,
    lessons: [
      {
        _id: "lesson-mcp-1",
        title: "Why Memory Matters",
        readingTime: "6 min",
        content:
          "A memory layer stores useful learning signals such as repeated doubts, mastered topics, goals, and preferred explanation style. A tutor can use this context to avoid repeating generic answers and to focus on the learner's current needs.",
        knowledgeTags: ["Memory", "Personalized Learning"]
      },
      {
        _id: "lesson-mcp-2",
        title: "Designing Safe Memory",
        readingTime: "8 min",
        content:
          "Safe educational memory should be transparent, scoped to learning, and easy to reset. It should record academic signals, not unnecessary private details.",
        knowledgeTags: ["MCP", "Safety"]
      }
    ]
  },
  {
    _id: "course-iot-engagement",
    title: "IoT Engagement Analytics",
    description:
      "Simulate IoT learner engagement signals and learn how dashboards can highlight attention and fatigue patterns.",
    category: "IoT",
    level: "Beginner",
    duration: "2 weeks",
    coverImage:
      "https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?auto=format&fit=crop&w=1200&q=80",
    instructor: "Ms. Kavya Menon",
    topics: ["IoT Sensors", "Engagement Score", "Analytics"],
    progress: 82,
    lessons: [
      {
        _id: "lesson-iot-1",
        title: "Learning Signals from Devices",
        readingTime: "5 min",
        content:
          "IoT devices can simulate signals like attention score, posture state, session duration, and interaction frequency. In Edu_Mind these are demo values, but the data model is ready for real device telemetry.",
        knowledgeTags: ["IoT", "Telemetry"]
      },
      {
        _id: "lesson-iot-2",
        title: "Interpreting Engagement",
        readingTime: "7 min",
        content:
          "Engagement analytics should support learners rather than label them. Low engagement can suggest fatigue, confusion, or distractions, so dashboards should recommend supportive next steps.",
        knowledgeTags: ["Analytics", "Engagement"]
      }
    ]
  }
];

export const demoKnowledgeSnippets = [
  {
    source: "RAG Foundations Notes",
    topic: "RAG",
    keywords: ["rag", "retrieval", "grounded", "verified", "knowledge base"],
    questions: [
      "What is RAG?",
      "Explain retrieval augmented generation",
      "How does RAG help an AI tutor?"
    ],
    text:
      "RAG retrieves relevant trusted passages before generating an answer, helping educational AI stay grounded in verified content."
  },
  {
    source: "RAG Evaluation Checklist",
    topic: "RAG Evaluation",
    keywords: ["evaluate", "evaluation", "accuracy", "sources", "hallucination"],
    questions: [
      "How do I evaluate a RAG answer?",
      "How can I check if an AI answer is grounded?",
      "Why does RAG reduce hallucination?"
    ],
    text:
      "A strong RAG answer should be checked for source relevance, factual accuracy, completeness, and whether it avoids unsupported claims."
  },
  {
    source: "RAG vs Fine-Tuning Notes",
    topic: "RAG vs Fine-Tuning",
    keywords: ["fine tuning", "finetuning", "compare", "difference", "model update"],
    questions: [
      "What is the difference between RAG and fine-tuning?",
      "When should I use RAG instead of fine-tuning?",
      "Does RAG train the model?"
    ],
    text:
      "RAG adds fresh external knowledge at answer time, while fine-tuning changes model behavior through training examples. RAG is often better for frequently updated educational content."
  },
  {
    source: "Source Grounding Guide",
    topic: "Source Grounding",
    keywords: ["source", "citation", "grounding", "trusted", "verified"],
    questions: [
      "Why is source grounding important?",
      "What makes an answer verified?",
      "How should an AI cite learning material?"
    ],
    text:
      "Source grounding connects an answer to trusted material, making it easier for students and teachers to inspect why the answer was produced."
  },
  {
    source: "MCP Memory Guide",
    topic: "MCP Memory",
    keywords: ["mcp", "memory", "personalization", "context", "learner profile"],
    questions: [
      "What is MCP-style memory?",
      "How does memory personalize tutoring?",
      "What learner context should the tutor remember?"
    ],
    text:
      "MCP-style memory stores structured learner context such as weak topics, recent doubts, and preferred explanation style."
  },
  {
    source: "Safe Learning Memory Rules",
    topic: "Memory Safety",
    keywords: ["safe memory", "privacy", "reset", "store", "avoid"],
    questions: [
      "What should learning memory not store?",
      "How can memory be safe for students?",
      "Can a learner reset memory?"
    ],
    text:
      "Safe learning memory should be transparent, limited to educational signals, easy to reset, and should avoid unnecessary personal details."
  },
  {
    source: "IoT Engagement Primer",
    topic: "IoT",
    keywords: ["iot", "engagement", "attention", "posture", "device", "sensor"],
    questions: [
      "How does IoT engagement score work?",
      "What learner data can IoT simulate?",
      "How do attention and posture affect analytics?"
    ],
    text:
      "Engagement simulations can combine attention score, posture, session time, and topic revisits to identify supportive learning interventions."
  },
  {
    source: "Low Engagement Intervention Notes",
    topic: "Engagement Support",
    keywords: ["low engagement", "tired", "distracted", "break", "intervention"],
    questions: [
      "What should I do if engagement is low?",
      "Does low attention mean the student is weak?",
      "How should the platform respond to distraction?"
    ],
    text:
      "Low engagement should trigger supportive actions such as a short break, simpler examples, smaller lesson chunks, or a targeted review question."
  },
  {
    source: "Progress Analytics Rubric",
    topic: "Progress",
    keywords: ["progress", "weak topics", "quiz", "revisits", "scores"],
    questions: [
      "How are weak topics detected?",
      "Which weak topic should I revise?",
      "How do quiz scores affect recommendations?"
    ],
    text:
      "Weak topics are detected by combining low quiz scores, frequent revisits, and repeated AI tutor questions on the same concept."
  },
  {
    source: "Study Recommendation Playbook",
    topic: "Recommendations",
    keywords: ["recommend", "study plan", "next topic", "practice", "revision"],
    questions: [
      "What should I study next?",
      "Can you make a study plan?",
      "How should I revise after a low quiz score?"
    ],
    text:
      "A useful study recommendation picks one weak topic, reviews the shortest relevant lesson, asks the tutor one doubt, and ends with a quick quiz."
  },
  {
    source: "Knowledge Upload Workflow",
    topic: "Knowledge Base Upload",
    keywords: ["upload", "document", "knowledge base", "pdf", "index"],
    questions: [
      "How are uploaded documents used?",
      "What happens after I upload a PDF?",
      "How does the knowledge base support RAG?"
    ],
    text:
      "Uploaded documents are stored with metadata and a demo summary, then treated as retrievable knowledge snippets for future RAG answers."
  },
  {
    source: "AWS Kendra Integration Plan",
    topic: "AWS Kendra",
    keywords: ["kendra", "aws", "index", "retrieve", "search"],
    questions: [
      "How can AWS Kendra be added later?",
      "Where would Kendra fit in this project?",
      "What does KENDRA_INDEX_ID do?"
    ],
    text:
      "AWS Kendra can replace the demo retriever by indexing uploaded educational files and returning relevant passages through a configured Kendra index."
  },
  {
    source: "AWS Bedrock Integration Plan",
    topic: "AWS Bedrock",
    keywords: ["bedrock", "llm", "agent", "model", "aws"],
    questions: [
      "How can AWS Bedrock be added later?",
      "Where does the LLM service connect?",
      "Can Bedrock replace the mock tutor?"
    ],
    text:
      "AWS Bedrock can replace the mock LLM service by generating tutor responses from retrieved snippets, memory context, and the learner question."
  }
];

export const demoProgress = {
  enrolledCourses: 3,
  lessonsCompleted: 12,
  totalLessons: 18,
  aiDoubtsSolved: 27,
  engagementScore: 78,
  weakTopics: ["Vector spaces", "RAG evaluation", "IoT sampling rate"],
  recommendedTopics: ["Grounded AI answers", "Memory-safe personalization", "Engagement trends"],
  quizScores: [
    { topic: "RAG", score: 84 },
    { topic: "MCP Memory", score: 76 },
    { topic: "IoT Analytics", score: 68 }
  ],
  sessionDurationMinutes: 42,
  topicRevisits: 6,
  engagementLevel: "High"
};

export const demoIotData = [
  {
    deviceId: "edu-band-101",
    attentionScore: 82,
    engagementScore: 86,
    heartRate: 78,
    posture: "focused",
    sessionMinutes: 32,
    topic: "RAG",
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString()
  },
  {
    deviceId: "edu-band-101",
    attentionScore: 67,
    engagementScore: 70,
    heartRate: 84,
    posture: "neutral",
    sessionMinutes: 24,
    topic: "IoT Analytics",
    createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString()
  },
  {
    deviceId: "edu-band-101",
    attentionScore: 58,
    engagementScore: 61,
    heartRate: 88,
    posture: "distracted",
    sessionMinutes: 18,
    topic: "Vector spaces",
    createdAt: new Date(Date.now() - 1000 * 60 * 240).toISOString()
  }
];
