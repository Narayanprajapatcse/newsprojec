import { Sparkles, ThumbsUp, Bookmark } from "lucide-react";
import { useState } from "react";

export default function Recommended() {
  const [recommendations, setRecommendations] = useState([
    {
      id: 1,
      title: "Deep Learning Breakthrough: New Architecture Beats Transformers",
      source: "AI Daily",
      category: "AI",
      isSaved: false,
    },
    {
      id: 2,
      title: "Top 10 Tech Trends That Will Define 2026",
      source: "TechCrunch",
      category: "Tech",
      isSaved: false,
    },
    {
      id: 3,
      title: "The Future of Startups: AI-First Companies Lead the Way",
      source: "Forbes",
      category: "Business",
      isSaved: false,
    },
    {
      id: 4,
      title: "Quantum Computing Breakthrough: 1000-Qubit Processor",
      source: "Quantum Weekly",
      category: "Science",
      isSaved: false,
    },
  ]);

  const handleSave = (id) => {
    setRecommendations((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isSaved: !item.isSaved } : item,
      ),
    );
  };

  return (
    <div className="bg-[#0B1220] rounded-xl p-4 border border-gray-800">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="text-purple-400 w-4 h-4" />
        <h2 className="text-white font-semibold text-sm">Recommended</h2>
      </div>

      <div className="space-y-3">
        {recommendations.map((item) => (
          <div
            key={item.id}
            className="p-2 rounded-lg hover:bg-gray-800/50 cursor-pointer transition"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <p className="text-sm text-gray-300 hover:text-white transition line-clamp-2">
                  {item.title}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-gray-500">{item.source}</span>
                  <span className="text-xs px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400">
                    {item.category}
                  </span>
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleSave(item.id);
                }}
                className={`p-1 rounded transition hover:scale-110 ${
                  item.isSaved
                    ? "text-blue-400"
                    : "text-gray-500 hover:text-yellow-400"
                }`}
              ></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
