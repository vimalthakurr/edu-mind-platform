import { ArrowLeft, BookOpenCheck, CheckCircle2, Clock, Sparkles } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import ProgressCard from "../components/ProgressCard";
import { findLessonById } from "../data/demoData";
import { saveProgress } from "../services/progressService";

const Lesson = () => {
  const { id } = useParams();
  const { lesson, course } = findLessonById(id);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleComplete = async () => {
    setIsSaving(true);
    await saveProgress({
      completedLessons: 13,
      lesson: id,
      engagementLevel: "High"
    });
    setIsCompleted(true);
    setIsSaving(false);
  };

  if (!lesson) {
    return (
      <div className="surface p-8 text-center">
        <h2 className="text-2xl font-black text-slate-950">Lesson not found</h2>
        <Link to="/courses" className="btn-primary mt-5">
          Back to Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        to={`/courses/${course._id}`}
        className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-blue-700"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to course
      </Link>

      <section className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <article className="surface p-6 sm:p-8">
          <div className="flex flex-wrap gap-2">
            {lesson.knowledgeTags.map((tag) => (
              <span key={tag} className="badge">
                {tag}
              </span>
            ))}
          </div>
          <h2 className="mt-5 text-3xl font-black text-slate-950 sm:text-4xl">{lesson.title}</h2>
          <p className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-500">
            <Clock className="h-4 w-4" aria-hidden="true" />
            {lesson.readingTime}
          </p>

          <div className="mt-8 space-y-5 text-base leading-8 text-slate-700">
            {lesson.content.split(". ").map((sentence) => (
              <p key={sentence}>{sentence.endsWith(".") ? sentence : `${sentence}.`}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleComplete}
              disabled={isSaving || isCompleted}
              className="btn-primary"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              {isCompleted ? "Lesson Completed" : isSaving ? "Saving..." : "Mark Complete"}
            </button>
            <Link to="/ai-tutor" className="btn-secondary">
              Ask about this lesson
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </article>

        <aside className="space-y-5">
          <ProgressCard
            title="Course"
            value={course.title}
            subtitle={course.category}
            icon={BookOpenCheck}
            tone="blue"
          />
          <div className="surface p-5">
            <h3 className="text-lg font-black text-slate-950">RAG notes</h3>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              This lesson's tags are passed as simulated retrieval context when you ask the AI tutor.
            </p>
          </div>
          <div className="surface p-5">
            <h3 className="text-lg font-black text-slate-950">Learning memory</h3>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              Repeated doubts from this topic become part of the MCP-style memory summary.
            </p>
          </div>
        </aside>
      </section>
    </div>
  );
};

export default Lesson;
