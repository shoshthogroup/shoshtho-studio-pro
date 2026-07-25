import {
  Bell,
  Search,
  Moon,
  UserCircle,
} from "lucide-react";

export default function Header() {
  return (
    <header className="mb-6 flex items-center justify-between rounded-xl bg-white p-5 shadow-sm">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Dashboard
        </h1>

        <p className="text-sm text-slate-500">
          Welcome to SHOSHTHO Studio Pro
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
          <Search size={18} className="text-slate-500" />
          <input
            type="text"
            placeholder="Search..."
            className="w-56 bg-transparent outline-none"
          />
        </div>

        <button className="rounded-lg p-2 hover:bg-slate-100">
          <Bell size={20} />
        </button>

        <button className="rounded-lg p-2 hover:bg-slate-100">
          <Moon size={20} />
        </button>

        <button className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 hover:bg-slate-50">
          <UserCircle size={22} />
          <span className="text-sm font-medium">
            Abdus Salam
          </span>
        </button>
      </div>
    </header>
  );
}