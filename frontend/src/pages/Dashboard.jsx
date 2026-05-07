import {
  Activity,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  Gauge,
  Lightbulb,
  MessageSquareText,
  TrendingUp
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CourseCard from "../components/CourseCard";
import Loader from "../components/Loader";
import ProgressCard from "../components/ProgressCard";
import { useAuth } from "../context/AuthContext";
import { getChatHistory } from "../services/chatService";
import { getCourses } from "../services/courseService";
import { getIotAnalytics } from "../services/iotService";
import { getProgress } from "../services/progressService";

const Dashboard = () => {
  const { user } = useAuth();
  const [courses, setCourses] = useState([]);
  const [progress, setProgress] = useState(null);
  const [messages, setMessages] = useState([]);
  const [iot, setIot] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      const [courseData, progressData, chatData, iotData] = await Promise.all([
        getCourses(),
        getProgress(),
        getChatHistory(),
        getIotAnalytics()
      ]);

      setCourses(courseData);
      setProgress(progressData.progress);
      setMessages(chatData.slice(-3).reverse());
      setIot(iotData.analytics);
      setIsLoading(false);
    };

    loadDashboard();
  }, []);

  if (isLoading) {
    return <Loader label="Preparing dashboard" />;
  }

  const stats = [
    {
      title: "Courses enrolled",
      value: progress.enrolledCourses,
      subtitle: "Active personalized tracks",
      icon: BookOpen,
      tone: "blue"
    },
    {
      title: "Lessons completed",
      value: `${progress.lessonsCompleted}/${progress.totalLessons}`,
      subtitle: "Across AI, memory, and IoT modules",
      icon: CheckCircle2,
      tone: "emerald"
    },
    {
      title: "AI doubts solved",
      value: progress.aiDoubtsSolved,
      subtitle: "Tutor responses with memory context",
      icon: BrainCircuit,
      tone: "violet"
    },
    {
      title: "Engagement score",
      value: `${progress.engagementScore}%`,
      subtitle: iot?.trend || "IoT simulation active",
      icon: Gauge,
      tone: "cyan"
    }
  ];

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-lg bg-gradient-to-br from-slate-950 via-blue-950 to-violet-950 p-6 text-white shadow-soft">
        <div className="grid gap-6 lg:grid-cols-[1fr_320px] lg:items-center">
          <div>
            <p className="text-sm font-semibold text-cyan-200">Welcome student</p>
            <h2 className="mt-2 text-3xl font-black sm:text-4xl">
              Keep going, {user?.name || "Demo Student"}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-200">
              Your tutor memory shows recurring doubt patterns, and the IoT simulator is ready to
              suggest a focused next session.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link to="/ai-tutor" className="btn-primary">
                Ask AI Tutor
                <MessageSquareText className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/progress"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                View Progress
                <TrendingUp className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="rounded-lg border border-white/15 bg-white/10 p-5 backdrop-blur">
            <p className="text-sm font-semibold text-slate-100">IoT engagement simulation</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div>
                <p className="text-3xl font-black">{iot?.averageAttention || 69}%</p>
                <p className="mt-1 text-xs text-slate-300">Attention</p>
              </div>
              <div>
                <p className="text-3xl font-black">{iot?.averageSessionMinutes || 25}m</p>
                <p className="mt-1 text-xs text-slate-300">Avg session</p>
              </div>
              <div>
                <p className="text-3xl font-black">{iot?.focusedSessionRate || 33}%</p>
                <p className="mt-1 text-xs text-slate-300">Focused rate</p>
              </div>
              <div>
                <p className="text-3xl font-black">{iot?.totalSessions || 3}</p>
                <p className="mt-1 text-xs text-slate-300">Sessions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <ProgressCard key={stat.title} {...stat} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black text-slate-950">Continue Learning</h2>
              <p className="text-sm text-slate-500">Recommended courses from your learning graph</p>
            </div>
            <Link to="/courses" className="text-sm font-bold text-primary hover:text-blue-700">
              View all
            </Link>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {courses.slice(0, 2).map((course) => (
              <CourseCard key={course._id} course={course} />
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <div className="surface p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-lg border border-amber-100 bg-amber-50 p-3 text-amber-700">
                <Lightbulb className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-lg font-black text-slate-950">Recommended topics</h2>
                <p className="text-sm text-slate-500">Based on progress and recent doubts</p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {progress.recommendedTopics.map((topic) => (
                <span key={topic} className="badge">
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <div className="surface p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-lg border border-rose-100 bg-rose-50 p-3 text-rose-700">
                <Activity className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-lg font-black text-slate-950">Weak topics</h2>
                <p className="text-sm text-slate-500">Target these in the next lesson</p>
              </div>
            </div>
            <div className="mt-5 space-y-3">
              {progress.weakTopics.map((topic) => (
                <div key={topic} className="flex items-center justify-between rounded-lg bg-slate-50 px-4 py-3">
                  <span className="text-sm font-semibold text-slate-700">{topic}</span>
                  <span className="text-xs font-bold text-rose-600">Review</span>
                </div>
              ))}
            </div>
          </div>

          <div className="surface p-5">
            <h2 className="text-lg font-black text-slate-950">Recent AI tutor messages</h2>
            <div className="mt-4 space-y-3">
              {messages.map((message) => (
                <Link
                  key={message._id}
                  to="/ai-tutor"
                  className="block rounded-lg border border-slate-100 bg-slate-50 px-4 py-3 transition hover:border-blue-200 hover:bg-blue-50"
                >
                  <p className="text-sm font-semibold text-slate-900">{message.question}</p>
                  <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">{message.answer}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
