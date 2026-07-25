import {
  Package,
  ShoppingCart,
  Users,
  Shirt,
  Sparkles,
  Calendar,
  FolderOpen,
  Briefcase,

} from "lucide-react";

import DashboardCard from "../components/dashboard/DashboardCard";
import StatCard from "../components/dashboard/StatCard";
const modules = [
  {
    title: "SHOSHTHO FOOD",
    description: "Products, Inventory, Labels & Sales",
    icon: Package,
  },
  {
    title: "WEAR & CRAFT",
    description: "Products, Collections & Campaigns",
    icon: Shirt,
  },
  {
    title: "AI Studio",
    description: "Prompt, Caption & Content Generator",
    icon: Sparkles,
  },
  {
    title: "Content Planner",
    description: "Plan your social media calendar",
    icon: Calendar,
  },
  {
    title: "Asset Manager",
    description: "Manage photos, logos and media",
    icon: FolderOpen,
  },
  {
    title: "Business Manager",
    description: "Orders, Customers & Invoices",
    icon: Briefcase,
  },
  
];
const stats = [
  {
    title: "Products",
    value: 124,
    icon: Package,
  },
  {
    title: "Orders",
    value: 32,
    icon: ShoppingCart,
  },
  {
    title: "Customers",
    value: 18,
    icon: Users,
  },
  {
    title: "AI Usage",
    value: 241,
    icon: Sparkles,
  },
];
export default function DashboardPage() {
  return (
    
    <div>
      <div className="mb-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
  {stats.map((stat) => (
    <StatCard
      key={stat.title}
      title={stat.title}
      value={stat.value}
      icon={stat.icon}
    />
  ))}
</div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800">
          Business Command Center
        </h2>

        <p className="mt-2 text-slate-500">
          Select a module to start working.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {modules.map((module) => (
          <DashboardCard
            key={module.title}
            title={module.title}
            description={module.description}
            icon={module.icon}
          />
        ))}
      </div>
    </div>
  );
}