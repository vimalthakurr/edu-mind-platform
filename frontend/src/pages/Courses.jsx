import { BookOpen, Filter } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import CourseCard from "../components/CourseCard";
import Loader from "../components/Loader";
import { getCourses } from "../services/courseService";

const filters = ["All", "AI Literacy", "Personalization", "IoT"];

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadCourses = async () => {
      setCourses(await getCourses());
      setIsLoading(false);
    };

    loadCourses();
  }, []);

  const filteredCourses = useMemo(() => {
    if (activeFilter === "All") return courses;
    return courses.filter((course) => course.category === activeFilter);
  }, [activeFilter, courses]);

  if (isLoading) {
    return <Loader label="Loading courses" />;
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-lg bg-gradient-to-br from-blue-600 to-violetai p-6 text-white shadow-soft sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex rounded-lg bg-white/15 p-3">
            <BookOpen className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-3xl font-black">Courses</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-50">
            Learn from verified educational content with progress-aware AI tutoring.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={[
                "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition",
                activeFilter === filter ? "bg-white text-slate-950" : "bg-white/15 text-white hover:bg-white/25"
              ].join(" ")}
            >
              <Filter className="h-4 w-4" aria-hidden="true" />
              {filter}
            </button>
          ))}
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredCourses.map((course) => (
          <CourseCard key={course._id} course={course} />
        ))}
      </section>
    </div>
  );
};

export default Courses;
