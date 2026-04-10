import {
  Globe,
  Cpu,
  TrendingUp,
  FlaskConical,
  Trophy,
  Landmark,
  Film,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import QuickLinks from "./QuickLinks";

export default function Sidebar({ onOpenSaved, saved = [] }) {
  const [active, setActive] = useState("All");

  const categories = [
    { name: "All", icon: Globe },
    { name: "Technology", icon: Cpu },
    { name: "Business", icon: TrendingUp },
    { name: "Science", icon: FlaskConical },
    { name: "Sports", icon: Trophy },
    { name: "Politics", icon: Landmark },
    { name: "Entertainment", icon: Film },
    { name: "AI", icon: Sparkles },
  ];

  return (
    <div className="w-64 h-screen bg-[#0B1220] text-white px-3 py-5 border-r border-gray-800 overflow-y-auto">
      {/* Categories Header */}
      <p className="text-gray-500 text-xs font-semibold mb-3 px-2 tracking-wider">
        CATEGORIES
      </p>

      {/* Category List */}
      <div className="space-y-1">
        {categories.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.name;

          return (
            <button
              key={item.name}
              onClick={() => setActive(item.name)}
              className={`transition-all duration-300 ease-out w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
                ${
                  isActive
                    ? "bg-blue-600/20 text-blue-400"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-sm">{item.name}</span>
            </button>
          );
        })}
      </div>

      {/* Divider */}
      <div className="border-t border-gray-800 my-5"></div>

      <QuickLinks onOpenSaved={onOpenSaved} savedCount={saved.length} />
    </div>
  );
}
