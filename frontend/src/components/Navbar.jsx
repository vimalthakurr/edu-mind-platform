import { Bell, LogOut, Search, Sparkles } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const routeTitles = {
  "/dashboard": "Student Dashboard",
  "/courses": "Courses",
  "/ai-tutor": "AI Tutor",
  "/progress": "Progress",
  "/knowledge-base": "Knowledge Base",
  "/admin": "Admin Dashboard"
};

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const title =
    routeTitles[location.pathname] ||
    (location.pathname.startsWith("/courses/") ? "Course Details" : "Edu_Mind");

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="flex min-h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-semibold uppercase text-primary">Edu_Mind</p>
          <h1 className="text-lg font-bold text-slate-950 sm:text-xl">{title}</h1>
        </div>

        <div className="hidden min-w-[280px] max-w-md flex-1 items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500 lg:flex">
          <Search className="mr-2 h-4 w-4 text-slate-400" aria-hidden="true" />
          Search lessons, doubts, topics
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/ai-tutor"
            className="hidden items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-primary transition hover:bg-blue-100 sm:inline-flex"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Tutor
          </Link>
          <button
            type="button"
            className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-50"
            aria-label="Notifications"
            title="Notifications"
          >
            <Bell className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="hidden items-center gap-3 sm:flex">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-blue-600 to-violetai text-sm font-bold text-white">
              {user?.name?.slice(0, 1) || "D"}
            </div>
            <div className="hidden lg:block">
              <p className="text-sm font-semibold text-slate-900">{user?.name || "Demo Student"}</p>
              <p className="text-xs text-slate-500">{user?.email || "demo@edumind.ai"}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-50"
            aria-label="Logout"
            title="Logout"
          >
            <LogOut className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
