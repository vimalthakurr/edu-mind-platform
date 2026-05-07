import {
  ArrowLeft,
  BookMarked,
  CheckCircle2,
  Clock,
  GraduationCap,
  PlayCircle,
  Users
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Loader from "../components/Loader";
import ProgressCard from "../components/ProgressCard";
import { getCourseById } from "../services/courseService";

const CourseDetails = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadCourse = async () => {
      setCourse(await getCourseById(id));
      setIsLoading(false);
    };

    loadCourse();
  }, [id]);

  if (isLoading) {
    return <Loader label="Opening course" />;
  }

  if (!course) {
    return (
      <div className="surface p-8 text-center">
        <h2 className="text-2xl font-black text-slate-950">Course not found</h2>
        <Link to="/courses" className="btn-primary mt-5">
          Back to Courses
        </Link>
      </div>
    );
  }

  const lessons = course.lessons || [];

  return (
    <div className="space-y-6">
      <Link to="/courses" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-blue-700">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to courses
      </Link>

      <section className="surface overflow-hidden">
        <div className="relative h-80">
          <img
            src={course.coverImage}
            alt={course.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/45 to-transparent" />
          <div className="absolute inset-y-0 left-0 flex max-w-3xl flex-col justify-end p-6 text-white sm:p-8">
            <span className="mb-4 inline-flex w-max rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur">
              {course.category}
            </span>
            <h2 className="text-3xl font-black leading-tight sm:text-4xl">{course.title}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-100">{course.description}</p>
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <ProgressCard
          title="Instructor"
          value={course.instructor || "Edu_Mind Faculty"}
          subtitle="Verified educational track"
          icon={GraduationCap}
          tone="blue"
        />
        <ProgressCard title="Duration" value={course.duration} subtitle="Estimated course effort" icon={Clock} tone="cyan" />
        <ProgressCard title="Learners" value={course.students || 720} subtitle="Demo enrollment count" icon={Users} tone="violet" />
        <ProgressCard title="Progress" value={`${course.progress || 0}%`} subtitle="Current completion level" icon={CheckCircle2} tone="emerald" />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="surface p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg border border-blue-100 bg-blue-50 p-3 text-primary">
              <BookMarked className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-950">Lessons</h2>
              <p className="text-sm text-slate-500">Reading modules connected to AI tutor context</p>
            </div>
          </div>

          <div className="mt-5 divide-y divide-slate-100">
            {lessons.map((lesson, index) => (
              <Link
                key={lesson._id}
                to={`/lessons/${lesson._id}`}
                className="flex items-center justify-between gap-4 py-4 transition hover:bg-slate-50"
              >
                <div className="flex items-center gap-4">
                  <div className="grid h-11 w-11 place-items-center rounded-lg bg-slate-100 text-sm font-black text-slate-600">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-950">{lesson.title}</h3>
                    <p className="mt-1 text-sm text-slate-500">{lesson.readingTime}</p>
                  </div>
                </div>
                <PlayCircle className="h-6 w-6 text-primary" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>

        <aside className="surface p-5">
          <h2 className="text-xl font-black text-slate-950">Topic map</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {course.topics?.map((topic) => (
              <span key={topic} className="badge">
                {topic}
              </span>
            ))}
          </div>
          <div className="mt-6 rounded-lg bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-700">Knowledge base alignment</p>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Lessons in this course are indexed as simulated snippets for RAG-based tutor answers.
            </p>
          </div>
        </aside>
      </section>
    </div>
  );
};

export default CourseDetails;
