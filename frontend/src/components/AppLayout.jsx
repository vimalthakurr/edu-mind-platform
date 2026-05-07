import { BarChart3, BookOpen, Bot, Database, LayoutDashboard } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const mobileItems = [
  { label: "Home", to: "/dashboard", icon: LayoutDashboard },
  { label: "Courses", to: "/courses", icon: BookOpen },
  { label: "Tutor", to: "/ai-tutor", icon: Bot },
  { label: "Progress", to: "/progress", icon: BarChart3 },
  { label: "KB", to: "/knowledge-base", icon: Database }
];

const AppLayout = () => {
  return (
    <div className="page-shell">
      <Sidebar />
      <div className="min-h-screen lg:pl-72">
        <Navbar />
        <main className="px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:pb-8">
          <Outlet />
        </main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white lg:hidden">
        <div className="grid grid-cols-5">
          {mobileItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  [
                    "flex flex-col items-center justify-center gap-1 px-2 py-2 text-xs font-semibold",
                    isActive ? "text-primary" : "text-slate-500"
                  ].join(" ")
                }
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                {item.label}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default AppLayout;
