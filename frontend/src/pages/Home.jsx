import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  Database,
  Gauge,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const features = [
  {
    title: "RAG Verified Answers",
    description: "Tutor responses are grounded in trusted course snippets and uploaded materials.",
    icon: ShieldCheck,
    tone: "text-blue-700 bg-blue-50 border-blue-100"
  },
  {
    title: "MCP Memory",
    description: "Recent doubts and weak topics shape explanations without needing paid services.",
    icon: BrainCircuit,
    tone: "text-violet-700 bg-violet-50 border-violet-100"
  },
  {
    title: "IoT Engagement",
    description: "Attention, posture, and session metrics are simulated for learner analytics.",
    icon: Gauge,
    tone: "text-cyan-700 bg-cyan-50 border-cyan-100"
  },
  {
    title: "Progress Tracking",
    description: "Dashboards surface weak topics, quiz trends, and recommended study actions.",
    icon: BarChart3,
    tone: "text-emerald-700 bg-emerald-50 border-emerald-100"
  }
];

const Home = () => {
  const { isAuthenticated } = useAuth();
  const startPath = isAuthenticated ? "/dashboard" : "/signup";

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-white text-primary">
              <BrainCircuit className="h-6 w-6" aria-hidden="true" />
            </span>
            <span className="text-xl font-black">Edu_Mind</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-semibold text-white/80 hover:text-white">
              Login
            </Link>
            <Link to={startPath} className="rounded-lg bg-white px-4 py-2 text-sm font-bold text-slate-950">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <section className="relative min-h-[720px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1800&q=85"
          alt="Students learning with digital devices"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-950/75" />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/75 via-slate-950/60 to-violet-950/75" />

        <div className="relative z-10 mx-auto flex min-h-[720px] max-w-7xl items-center px-4 pb-16 pt-28 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-blue-50 backdrop-blur">
              <Sparkles className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              RAG + MCP memory + IoT analytics
            </div>
            <h1 className="mt-7 text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">
              Edu_Mind
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-100 sm:text-xl">
              AI-powered personalized learning using RAG, MCP memory, and IoT engagement analytics
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to={startPath} className="btn-primary">
                Get Started
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to={isAuthenticated ? "/ai-tutor" : "/login"}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                Try AI Tutor
                <BrainCircuit className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-4 py-16 text-slate-950 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article key={feature.title} className="surface p-6">
                  <div className={`inline-flex rounded-lg border p-3 ${feature.tone}`}>
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="mt-5 text-xl font-black text-slate-950">{feature.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{feature.description}</p>
                </article>
              );
            })}
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="surface overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1400&q=80"
                alt="Learning analytics dashboard"
                className="h-72 w-full object-cover"
              />
            </div>
            <div className="surface p-6">
              <div className="inline-flex rounded-lg border border-amber-100 bg-amber-50 p-3 text-amber-700">
                <Database className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-2xl font-black text-slate-950">
                Demo-first, integration-ready
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Edu_Mind runs locally with mock AI, simulated IoT telemetry, and upload-ready RAG
                endpoints. The service layer leaves clear space for AWS Bedrock and Kendra later.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
