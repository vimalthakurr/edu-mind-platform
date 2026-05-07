import { ArrowRight, Clock, Users } from "lucide-react";
import { Link } from "react-router-dom";

const accentMap = {
  blue: "from-blue-600 to-cyan-500",
  violet: "from-violetai to-fuchsia-500",
  cyan: "from-cyan-600 to-emerald-500"
};

const CourseCard = ({ course }) => {
  const gradient = accentMap[course.accent] || "from-blue-600 to-violetai";

  return (
    <article className="surface overflow-hidden transition hover:-translate-y-1 hover:shadow-glow">
      <div className="relative h-44 overflow-hidden">
        <img
          src={course.coverImage}
          alt={course.title}
          className="h-full w-full object-cover"
        />
        <div className={`absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t ${gradient} opacity-85`} />
        <div className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-slate-700">
          {course.level}
        </div>
      </div>

      <div className="p-5">
        <p className="text-xs font-bold uppercase text-primary">{course.category}</p>
        <h3 className="mt-2 min-h-14 text-xl font-black text-slate-950">{course.title}</h3>
        <p className="mt-3 min-h-16 text-sm leading-6 text-slate-600">{course.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {course.topics?.slice(0, 3).map((topic) => (
            <span key={topic} className="badge">
              {topic}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between text-sm text-slate-500">
          <span className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4" aria-hidden="true" />
            {course.duration}
          </span>
          <span className="inline-flex items-center gap-2">
            <Users className="h-4 w-4" aria-hidden="true" />
            {course.students || 720}
          </span>
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>Progress</span>
            <span>{course.progress || 0}%</span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-slate-100">
            <div
              className={`h-2 rounded-full bg-gradient-to-r ${gradient}`}
              style={{ width: `${course.progress || 0}%` }}
            />
          </div>
        </div>

        <Link to={`/courses/${course._id}`} className="btn-secondary mt-5 w-full">
          Open Course
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
};

export default CourseCard;
