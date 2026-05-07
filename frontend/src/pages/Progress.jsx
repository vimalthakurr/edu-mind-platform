import {
  Activity,
  BarChart3,
  Clock3,
  Gauge,
  RotateCcw,
  Target,
  TrendingUp
} from "lucide-react";
import { useEffect, useState } from "react";
import Loader from "../components/Loader";
import ProgressCard from "../components/ProgressCard";
import { getIotAnalytics } from "../services/iotService";
import { getProgress } from "../services/progressService";

const Progress = () => {
  const [progress, setProgress] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [iot, setIot] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadProgress = async () => {
      const [progressData, iotData] = await Promise.all([getProgress(), getIotAnalytics()]);
      setProgress(progressData.progress);
      setRecommendations(progressData.recommendations);
      setIot(iotData.analytics);
      setIsLoading(false);
    };

    loadProgress();
  }, []);

  if (isLoading) {
    return <Loader label="Loading analytics" />;
  }

  const completion = Math.round((progress.lessonsCompleted / progress.totalLessons) * 100);

  return (
    <div className="space-y-6">
      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <ProgressCard
          title="Course completion"
          value={`${completion}%`}
          subtitle={`${progress.lessonsCompleted} of ${progress.totalLessons} lessons completed`}
          icon={TrendingUp}
          tone="emerald"
        />
        <ProgressCard
          title="Quiz average"
          value={`${Math.round(
            progress.quizScores.reduce((sum, item) => sum + item.score, 0) /
              progress.quizScores.length
          )}%`}
          subtitle="Across tracked topics"
          icon={BarChart3}
          tone="blue"
        />
        <ProgressCard
          title="Session duration"
          value={`${progress.sessionDurationMinutes}m`}
          subtitle="Latest focused learning session"
          icon={Clock3}
          tone="cyan"
        />
        <ProgressCard
          title="Engagement level"
          value={progress.engagementLevel}
          subtitle={`${iot.averageEngagement}% average IoT engagement`}
          icon={Gauge}
          tone="violet"
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <div className="surface p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-lg border border-blue-100 bg-blue-50 p-3 text-primary">
                <BarChart3 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-xl font-black text-slate-950">Quiz scores</h2>
                <p className="text-sm text-slate-500">Topic-level mastery from demo assessments</p>
              </div>
            </div>
            <div className="mt-5 space-y-4">
              {progress.quizScores.map((score) => (
                <div key={score.topic}>
                  <div className="flex items-center justify-between text-sm font-semibold text-slate-700">
                    <span>{score.topic}</span>
                    <span>{score.score}%</span>
                  </div>
                  <div className="mt-2 h-3 rounded-full bg-slate-100">
                    <div
                      className="h-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500"
                      style={{ width: `${score.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <ProgressCard
              title="Topic revisits"
              value={progress.topicRevisits}
              subtitle="Repeated study loops detected"
              icon={RotateCcw}
              tone="amber"
            />
            <ProgressCard
              title="AI doubts solved"
              value={progress.aiDoubtsSolved}
              subtitle="Tutor answers saved to memory"
              icon={Activity}
              tone="rose"
            />
          </div>
        </div>

        <aside className="space-y-5">
          <div className="surface p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-lg border border-rose-100 bg-rose-50 p-3 text-rose-700">
                <Target className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-xl font-black text-slate-950">Weak topics</h2>
                <p className="text-sm text-slate-500">Prioritized for the next study cycle</p>
              </div>
            </div>
            <div className="mt-5 space-y-3">
              {progress.weakTopics.map((topic) => (
                <div key={topic} className="rounded-lg border border-slate-100 bg-slate-50 px-4 py-3">
                  <p className="text-sm font-bold text-slate-800">{topic}</p>
                  <p className="mt-1 text-xs text-slate-500">Detected from scores, revisits, and doubts</p>
                </div>
              ))}
            </div>
          </div>

          <div className="surface p-5">
            <h2 className="text-xl font-black text-slate-950">Recommended topics</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {(recommendations?.recommendedTopics || progress.recommendedTopics).map((topic) => (
                <span key={topic} className="badge">
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
};

export default Progress;
