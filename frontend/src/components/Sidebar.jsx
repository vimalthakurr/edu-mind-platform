import {
  BarChart3,
  BookOpen,
  BrainCircuit,
  Database,
  GraduationCap,
  LayoutDashboard,
  ShieldCheck
} from "lucide-react";
import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "Courses", to: "/courses", icon: BookOpen },
  { label: "AI Tutor", to: "/ai-tutor", icon: BrainCircuit },
  { label: "Progress", to: "/progress", icon: BarChart3 },
  { label: "Knowledge", to: "/knowledge-base", icon: Database },
  { label: "Admin", to: "/admin", icon: ShieldCheck }
];

const Sidebar = () => {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-slate-800 bg-slate-950 text-white lg:block">
      <div className="flex h-full flex-col">
        <div className="flex h-20 items-center gap-3 border-b border-slate-800 px-6">
          <div className="grid h-11 w-11 place-items-center rounded-lg bg-gradient-to-br from-primary to-violetai shadow-glow">
            <GraduationCap className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xl font-black">Edu_Mind</p>
            <p className="text-xs text-slate-400">AI Learning Studio</p>
          </div>
        </div>

        <nav className="flex-1 space-y-2 px-4 py-6">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  [
                    "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition",
                    isActive
                      ? "bg-white text-slate-950 shadow-soft"
                      : "text-slate-300 hover:bg-slate-900 hover:text-white"
                  ].join(" ")
                }
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="m-4 rounded-lg border border-slate-800 bg-slate-900 p-4">
          <p className="text-sm font-semibold text-white">Engagement Monitor</p>
          <p className="mt-2 text-xs leading-5 text-slate-400">
            Live IoT simulation is running with attention, posture, and session metrics.
          </p>
          <div className="mt-4 h-2 rounded-full bg-slate-800">
            <div className="h-2 w-3/4 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400" />
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
