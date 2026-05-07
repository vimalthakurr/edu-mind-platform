import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import progressRoutes from "./routes/progressRoutes.js";
import knowledgeRoutes from "./routes/knowledgeRoutes.js";
import iotRoutes from "./routes/iotRoutes.js";
import { errorHandler, notFound } from "./middleware/errorMiddleware.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Edu_Mind API is healthy",
    data: { service: "edu-mind-backend" }
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/knowledge", knowledgeRoutes);
app.use("/api/iot", iotRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
