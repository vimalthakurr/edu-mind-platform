# Edu_Mind

Edu_Mind is a full-stack IoT-based EduTech platform prototype using React, Express, MongoDB, JWT authentication, RAG-style retrieval simulation, MCP-style learner memory, and mock LLM tutoring.

The first version runs locally without AWS, OpenAI, or paid services. AI tutor answers, RAG snippets, memory context, progress analytics, and IoT engagement signals use demo data and placeholder services that can be replaced with production integrations later.

## Features

- Student signup and login with JWT authentication
- Protected React dashboard routes
- Modern React + Vite + Tailwind interface
- Course catalog, course details, and lesson reading pages
- AI Tutor chat with demo step-by-step answers
- RAG simulation using verified snippets and uploaded documents
- MCP-style memory simulation from previous chat history
- Progress analytics, weak topics, quiz scores, revisits, and recommendations
- Simulated IoT engagement data and analytics
- Knowledge Base document upload endpoint using Multer
- Admin dashboard with course form, uploaded files, student analytics, and IoT overview
- In-memory fallbacks when MongoDB is not running

## Folder Structure

```text
edu-mind-platform/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── pages/
│   │   └── services/
│   └── .env.example
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── uploads/
│   │   └── utils/
│   └── .env.example
└── README.md
```

## Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

Frontend environment:

```env
VITE_API_URL=http://localhost:5000/api
```

## Run Backend

```bash
cd backend
npm install
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

Backend environment:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/edu_mind
JWT_SECRET=edu_mind_secret_key
AWS_REGION=us-east-1
KENDRA_INDEX_ID=
BEDROCK_AGENT_ID=
BEDROCK_AGENT_ALIAS_ID=
```

MongoDB is optional for the demo. If MongoDB is not running, the backend logs a warning and uses in-memory demo data.

## API Endpoints

```text
POST /api/auth/signup
POST /api/auth/login
GET  /api/courses
GET  /api/courses/:id
POST /api/chat/ask
GET  /api/chat/history
GET  /api/progress
POST /api/progress
POST /api/knowledge/upload
GET  /api/knowledge/documents
POST /api/iot
GET  /api/iot/analytics
```

## Demo Login

```text
Email: demo@edumind.ai
Password: demo123
```

The frontend also falls back to local demo authentication when the API is not running.

## Future AWS Bedrock/Kendra Integration

1. Replace `backend/src/services/ragService.js` with AWS Kendra retrieval calls using `KENDRA_INDEX_ID`.
2. Add document parsing and ingestion after `POST /api/knowledge/upload`.
3. Replace `backend/src/services/llmService.js` with AWS Bedrock model or Bedrock Agent calls.
4. Convert `backend/src/services/mcpMemoryService.js` into a real MCP resource provider for learner memory.
5. Store IoT telemetry from real devices through `POST /api/iot`.
