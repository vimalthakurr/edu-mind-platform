import { BrainCircuit, LogIn } from "lucide-react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { loginUser } from "../services/authService";

const Login = () => {
  const [form, setForm] = useState({ email: "demo@edumind.ai", password: "demo123" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const auth = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard";

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const data = await loginUser(form);
      auth.login(data);
      navigate(from, { replace: true });
    } catch (submitError) {
      setError(submitError.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="grid min-h-screen lg:grid-cols-2">
        <div className="relative hidden overflow-hidden bg-slate-950 lg:block">
          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1300&q=80"
            alt="Classroom learning"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-950/80 via-slate-950/55 to-violet-950/80" />
          <div className="relative z-10 flex h-full flex-col justify-between p-12 text-white">
            <Link to="/" className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-white text-primary">
                <BrainCircuit className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="text-xl font-black">Edu_Mind</span>
            </Link>
            <div>
              <h1 className="max-w-xl text-4xl font-black leading-tight">
                Personalized AI tutoring with verified educational context.
              </h1>
              <p className="mt-4 max-w-lg text-base leading-7 text-slate-100">
                Continue lessons, ask doubts, and inspect progress from one learning workspace.
              </p>
            </div>
          </div>
        </div>

        <main className="flex items-center justify-center px-4 py-10 sm:px-6">
          <form onSubmit={handleSubmit} className="surface w-full max-w-md p-6 sm:p-8">
            <div className="mb-8">
              <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-primary lg:hidden">
                <BrainCircuit className="h-5 w-5" aria-hidden="true" />
                Edu_Mind
              </Link>
              <h2 className="text-3xl font-black text-slate-950">Welcome back</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Demo login is prefilled for a quick local start.
              </p>
            </div>

            <div className="space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Email</span>
                <input
                  className="input-field"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Password</span>
                <input
                  className="input-field"
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>

            {error ? (
              <p className="mt-4 rounded-lg border border-rose-100 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
                {error}
              </p>
            ) : null}

            <button type="submit" className="btn-primary mt-6 w-full" disabled={isSubmitting}>
              <LogIn className="h-4 w-4" aria-hidden="true" />
              {isSubmitting ? "Signing in..." : "Login"}
            </button>

            <p className="mt-6 text-center text-sm text-slate-500">
              New to Edu_Mind?{" "}
              <Link to="/signup" className="font-bold text-primary hover:text-blue-700">
                Create account
              </Link>
            </p>
          </form>
        </main>
      </div>
    </div>
  );
};

export default Login;
