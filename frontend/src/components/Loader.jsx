import { Loader2 } from "lucide-react";

const Loader = ({ label = "Loading" }) => {
  return (
    <div className="flex min-h-[240px] items-center justify-center text-slate-500">
      <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-5 py-4 shadow-soft">
        <Loader2 className="h-5 w-5 animate-spin text-primary" aria-hidden="true" />
        <span className="text-sm font-semibold">{label}</span>
      </div>
    </div>
  );
};

export default Loader;
