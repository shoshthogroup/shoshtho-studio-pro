import {
  LayoutDashboard,
  Apple,
  Shirt,
  Sparkles,
  Calendar,
  FolderOpen,
  Briefcase,
  Settings,
} from "lucide-react";

import Logo from "./Logo";

const menu = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Apple, label: "SHOSHTHO FOOD" },
  { icon: Shirt, label: "WEAR & CRAFT" },
  { icon: Sparkles, label: "AI Studio" },
  { icon: Calendar, label: "Content Planner" },
  { icon: FolderOpen, label: "Asset Manager" },
  { icon: Briefcase, label: "Business Manager" },
  { icon: Settings, label: "Settings" },
];

export default function Sidebar() {
  return (
    <aside className="w-72 bg-green-900 text-white min-h-screen p-6">
      <Logo />

      <nav className="space-y-2">
        {menu.map(({ icon: Icon, label }) => (
          <button
            key={label}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition hover:bg-green-800"
          >
            <Icon size={20} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}