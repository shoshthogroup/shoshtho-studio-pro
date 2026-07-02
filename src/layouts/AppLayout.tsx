import { Outlet } from "react-router-dom";

export default function AppLayout() {
  return (
    <div className="min-h-screen flex bg-slate-100">
      {/* Sidebar */}
      <aside className="w-64 bg-green-800 text-white p-6">
        <h1 className="text-2xl font-bold">
          SHOSHTHO
        </h1>

        <p className="text-sm opacity-80 mt-1">
          Studio Pro
        </p>

        <nav className="mt-10 space-y-3">
          <p>🏠 Dashboard</p>
          <p>🍃 Food</p>
          <p>👕 Wear & Craft</p>
          <p>🤖 AI Suite</p>
          <p>📅 Planner</p>
          <p>⚙ Settings</p>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}