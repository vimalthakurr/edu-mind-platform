import {
  Activity,
  BookPlus,
  Database,
  Gauge,
  GraduationCap,
  Plus,
  UsersRound
} from "lucide-react";
import { useEffect, useState } from "react";
import ProgressCard from "../components/ProgressCard";
import { demoCourses, studentAnalytics } from "../data/demoData";
import { addCourse } from "../services/courseService";
import { getIotAnalytics } from "../services/iotService";
import { getKnowledgeDocuments } from "../services/knowledgeService";

const AdminDashboard = () => {
  const [documents, setDocuments] = useState([]);
  const [courses, setCourses] = useState(demoCourses);
  const [iot, setIot] = useState(null);
  const [form, setForm] = useState({
    title: "",
    category: "AI Literacy",
    level: "Beginner",
    duration: "3 weeks",
    description: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const loadAdminData = async () => {
      const [documentData, iotData] = await Promise.all([getKnowledgeDocuments(), getIotAnalytics()]);
      setDocuments(documentData);
      setIot(iotData.analytics);
    };

    loadAdminData();
  }, []);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    const course = await addCourse({
      ...form,
      coverImage:
        "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80",
      topics: form.category === "IoT" ? ["IoT", "Analytics"] : ["RAG", "AI Tutor"],
      instructor: "Admin Faculty"
    });

    setCourses((current) => [course, ...current]);
    setForm({
      title: "",
      category: "AI Literacy",
      level: "Beginner",
      duration: "3 weeks",
      description: ""
    });
    setIsSubmitting(false);
  };

  return (
    <div className="space-y-6">
      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <ProgressCard title="Courses" value={courses.length} subtitle="Published and demo tracks" icon={GraduationCap} tone="blue" />
        <ProgressCard title="Documents" value={documents.length} subtitle="RAG-ready uploads" icon={Database} tone="violet" />
        <ProgressCard title="Students" value={studentAnalytics.length} subtitle="Demo analytics cohort" icon={UsersRound} tone="emerald" />
        <ProgressCard title="IoT engagement" value={`${iot?.averageEngagement || 72}%`} subtitle={iot?.trend || "Simulation active"} icon={Gauge} tone="cyan" />
      </section>

      <section className="grid gap-6 xl:grid-cols-[420px_1fr]">
        <form onSubmit={handleSubmit} className="surface p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-lg border border-blue-100 bg-blue-50 p-3 text-primary">
              <BookPlus className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-950">Add course</h2>
              <p className="text-sm text-slate-500">Create a local course entry for the admin view</p>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Title</span>
              <input className="input-field" name="title" value={form.title} onChange={handleChange} required />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Description</span>
              <textarea
                className="input-field min-h-28 resize-none"
                name="description"
                value={form.description}
                onChange={handleChange}
                required
              />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Category</span>
                <select className="input-field" name="category" value={form.category} onChange={handleChange}>
                  <option>AI Literacy</option>
                  <option>Personalization</option>
                  <option>IoT</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Level</span>
                <select className="input-field" name="level" value={form.level} onChange={handleChange}>
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </label>
            </div>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Duration</span>
              <input className="input-field" name="duration" value={form.duration} onChange={handleChange} />
            </label>
          </div>

          <button type="submit" className="btn-primary mt-6 w-full" disabled={isSubmitting}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            {isSubmitting ? "Adding..." : "Add Course"}
          </button>
        </form>

        <div className="space-y-6">
          <div className="surface overflow-hidden">
            <div className="border-b border-slate-100 p-5">
              <h2 className="text-xl font-black text-slate-950">Student analytics</h2>
              <p className="text-sm text-slate-500">Progress, weak topics, and engagement overview</p>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-100 text-left text-sm">
                <thead className="bg-slate-50 text-xs font-bold uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-3">Student</th>
                    <th className="px-5 py-3">Course</th>
                    <th className="px-5 py-3">Progress</th>
                    <th className="px-5 py-3">Engagement</th>
                    <th className="px-5 py-3">Weak topic</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {studentAnalytics.map((student) => (
                    <tr key={student.name}>
                      <td className="px-5 py-4 font-bold text-slate-950">{student.name}</td>
                      <td className="px-5 py-4 text-slate-600">{student.course}</td>
                      <td className="px-5 py-4 text-slate-600">{student.progress}%</td>
                      <td className="px-5 py-4 text-slate-600">{student.engagement}%</td>
                      <td className="px-5 py-4 text-slate-600">{student.weakTopic}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="surface p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-lg border border-violet-100 bg-violet-50 p-3 text-violet-700">
                  <Database className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-lg font-black text-slate-950">Uploaded documents</h2>
                  <p className="text-sm text-slate-500">Knowledge files available for RAG</p>
                </div>
              </div>
              <div className="mt-5 space-y-3">
                {documents.slice(0, 4).map((document) => (
                  <div key={document._id} className="rounded-lg bg-slate-50 px-4 py-3">
                    <p className="text-sm font-bold text-slate-800">{document.originalName}</p>
                    <p className="mt-1 text-xs text-slate-500">{document.status || "uploaded"}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="surface p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-lg border border-cyan-100 bg-cyan-50 p-3 text-cyan-700">
                  <Activity className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-lg font-black text-slate-950">IoT engagement overview</h2>
                  <p className="text-sm text-slate-500">Simulated learner signal summary</p>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-slate-50 p-4">
                  <p className="text-2xl font-black text-slate-950">{iot?.averageAttention || 69}%</p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">Attention</p>
                </div>
                <div className="rounded-lg bg-slate-50 p-4">
                  <p className="text-2xl font-black text-slate-950">{iot?.focusedSessionRate || 33}%</p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">Focused sessions</p>
                </div>
                <div className="rounded-lg bg-slate-50 p-4">
                  <p className="text-2xl font-black text-slate-950">{iot?.averageSessionMinutes || 25}m</p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">Session duration</p>
                </div>
                <div className="rounded-lg bg-slate-50 p-4">
                  <p className="text-2xl font-black text-slate-950">{iot?.totalSessions || 3}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-500">Sessions</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
