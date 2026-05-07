export const demoUser = {
  _id: "demo-student",
  name: "Demo Student",
  email: "demo@edumind.ai",
  role: "student"
};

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
    students: 1240,
    accent: "blue",
    lessons: [
      {
        _id: "lesson-rag-1",
        courseId: "course-rag-foundations",
        title: "What is RAG?",
        readingTime: "7 min",
        content:
          "Retrieval augmented generation combines a search system with a language model. First, trusted documents are searched for relevant passages. Then the AI uses those passages to produce an answer. This reduces hallucination because the answer is grounded in the knowledge base. In Edu_Mind, the current version simulates this with curated snippets, while the service structure is ready for AWS Kendra or another retrieval layer.",
        knowledgeTags: ["RAG", "AI Tutor", "Grounded Answers"]
      },
      {
        _id: "lesson-rag-2",
        courseId: "course-rag-foundations",
        title: "Building Verified Answers",
        readingTime: "9 min",
        content:
          "A verified answer should cite the source concept, explain the idea in simple language, and avoid guessing when the knowledge base is incomplete. A good AI tutor separates facts from suggestions and shows the learner what evidence was used.",
        knowledgeTags: ["Kendra", "Verified Content", "Source Quality"]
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
    students: 890,
    accent: "violet",
    lessons: [
      {
        _id: "lesson-mcp-1",
        courseId: "course-mcp-memory",
        title: "Why Memory Matters",
        readingTime: "6 min",
        content:
          "A memory layer stores useful learning signals such as repeated doubts, mastered topics, goals, and preferred explanation style. A tutor can use this context to avoid repeating generic answers and focus on the learner's current needs.",
        knowledgeTags: ["Memory", "Personalized Learning"]
      },
      {
        _id: "lesson-mcp-2",
        courseId: "course-mcp-memory",
        title: "Designing Safe Memory",
        readingTime: "8 min",
        content:
          "Safe educational memory should be transparent, scoped to learning, and easy to reset. It should record academic signals, not unnecessary private details. Edu_Mind models this as MCP-style context that can later be connected to a real memory server.",
        knowledgeTags: ["MCP", "Safety", "Learner Context"]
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
    students: 1325,
    accent: "cyan",
    lessons: [
      {
        _id: "lesson-iot-1",
        courseId: "course-iot-engagement",
        title: "Learning Signals from Devices",
        readingTime: "5 min",
        content:
          "IoT devices can simulate signals like attention score, posture state, session duration, and interaction frequency. In Edu_Mind these are demo values, but the data model is ready for real device telemetry.",
        knowledgeTags: ["IoT", "Telemetry", "Engagement"]
      },
      {
        _id: "lesson-iot-2",
        courseId: "course-iot-engagement",
        title: "Interpreting Engagement",
        readingTime: "7 min",
        content:
          "Engagement analytics should support learners rather than label them. Low engagement can suggest fatigue, confusion, or distractions, so dashboards should recommend supportive next steps.",
        knowledgeTags: ["Analytics", "Engagement", "Recommendations"]
      }
    ]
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

export const demoChatHistory = [
  {
    _id: "chat-demo-1",
    question: "How does RAG reduce hallucination?",
    answer:
      "Based on the knowledge base simulation, RAG reduces hallucination by retrieving trusted content first and then grounding the AI answer in that content.",
    sources: ["RAG Foundations Notes"],
    createdAt: new Date(Date.now() - 1000 * 60 * 65).toISOString()
  },
  {
    _id: "chat-demo-2",
    question: "What should I revise for IoT engagement?",
    answer:
      "Start with attention score, session duration, and posture trends. Then connect those signals to supportive study recommendations.",
    sources: ["IoT Engagement Primer"],
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString()
  }
];

export const demoDocuments = [
  {
    _id: "doc-demo-1",
    originalName: "RAG Foundations Notes.pdf",
    fileName: "rag-foundations-demo.pdf",
    mimeType: "application/pdf",
    size: 284000,
    status: "indexed",
    tags: ["RAG", "Verified Answers"],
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
    status: "indexed",
    tags: ["IoT", "Analytics"],
    ragSummary: "Defines attention score, posture state, and engagement trends.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString()
  }
];

export const demoIotAnalytics = {
  analytics: {
    totalSessions: 3,
    averageAttention: 69,
    averageEngagement: 72.3,
    averageSessionMinutes: 24.7,
    focusedSessionRate: 33.3,
    latestTopic: "RAG",
    trend: "Engagement needs support"
  },
  records: [
    {
      _id: "iot-demo-1",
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
      _id: "iot-demo-2",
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
      _id: "iot-demo-3",
      deviceId: "edu-band-101",
      attentionScore: 58,
      engagementScore: 61,
      heartRate: 88,
      posture: "distracted",
      sessionMinutes: 18,
      topic: "Vector spaces",
      createdAt: new Date(Date.now() - 1000 * 60 * 240).toISOString()
    }
  ]
};

export const studentAnalytics = [
  {
    name: "Aarav Mehta",
    course: "RAG Foundations",
    progress: 78,
    engagement: 82,
    weakTopic: "Source grounding"
  },
  {
    name: "Nia Sharma",
    course: "MCP Memory",
    progress: 64,
    engagement: 71,
    weakTopic: "Context safety"
  },
  {
    name: "Kabir Rao",
    course: "IoT Engagement",
    progress: 88,
    engagement: 79,
    weakTopic: "Sampling rate"
  }
];

export const findLessonById = (lessonId) => {
  for (const course of demoCourses) {
    const lesson = course.lessons.find((item) => item._id === lessonId);
    if (lesson) {
      return { lesson, course };
    }
  }

  return { lesson: null, course: null };
};
