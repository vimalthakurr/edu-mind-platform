import { BrainCircuit, UserPlus } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { signupUser } from "../services/authService";

const Signup = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student"
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const auth = useAuth();
  const navigate = useNavigate();

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const data = await signupUser(form);
      auth.login(data);
      navigate("/dashboard");
    } catch (submitError) {
      setError(submitError.response?.data?.message || "Signup failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="grid min-h-screen lg:grid-cols-2">
        <main className="flex items-center justify-center px-4 py-10 sm:px-6">
          <form onSubmit={handleSubmit} className="surface w-full max-w-md p-6 sm:p-8">
            <div className="mb-8">
              <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-primary">
                <BrainCircuit className="h-5 w-5" aria-hidden="true" />
                Edu_Mind
              </Link>
              <h2 className="text-3xl font-black text-slate-950">Create account</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Start with demo data and connect the backend when ready.
              </p>
            </div>

            <div className="space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Full name</span>
                <input
                  className="input-field"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </label>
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
                  minLength={6}
                  required
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">Role</span>
                <select
                  className="input-field"
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                >
                  <option value="student">Student</option>
                  <option value="admin">Admin</option>
                </select>
              </label>
            </div>

            {error ? (
              <p className="mt-4 rounded-lg border border-rose-100 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
                {error}
              </p>
            ) : null}

            <button type="submit" className="btn-primary mt-6 w-full" disabled={isSubmitting}>
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              {isSubmitting ? "Creating..." : "Signup"}
            </button>

            <p className="mt-6 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link to="/login" className="font-bold text-primary hover:text-blue-700">
                Login
              </Link>
            </p>
          </form>
        </main>

        <div className="relative hidden overflow-hidden bg-slate-950 lg:block">
          <img
            src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1300&q=80"
            alt="Students collaborating"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-violet-950/85 via-slate-950/60 to-blue-950/80" />
          <div className="relative z-10 flex h-full items-end p-12 text-white">
            <div>
              <h1 className="max-w-xl text-4xl font-black leading-tight">
                Build stronger learning loops with AI, analytics, and verified content.
              </h1>
              <p className="mt-4 max-w-lg text-base leading-7 text-slate-100">
                Edu_Mind is ready for local demos today and AWS-powered retrieval tomorrow.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
