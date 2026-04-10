import { Flame } from "lucide-react";

export default function Trending() {
  const trendingData = [
    { id: 1, title: "AI Revolution in 2026", trend: "+156%" },
    { id: 2, title: "Apple Vision Pro Updates", trend: "+89%" },
    { id: 3, title: "New SpaceX Launch", trend: "+312%" },
    { id: 4, title: "Climate Breakthrough 2026", trend: "+67%" },
    { id: 5, title: "Quantum Computing Breakthrough", trend: "+178%" },
    { id: 6, title: "Electric Vehicle Revolution", trend: "+145%" },
  ];

  const getTrendColor = (trend) => {
    const value = parseInt(trend);
    if (value > 200) return "text-red-500";
    if (value > 100) return "text-orange-500";
    return "text-green-500";
  };

  return (
    <div className="bg-[#0B1220] rounded-xl p-4 border border-gray-800">
      <div className="flex items-center gap-2 mb-4">
        <Flame className="text-orange-400 w-4 h-4" />
        <h2 className="text-white font-semibold text-sm">Trending</h2>
      </div>

      <div className="space-y-2">
        {trendingData.map((item, index) => (
          <div
            key={item.id}
            className="p-2 rounded-lg hover:bg-gray-800/50 cursor-pointer transition"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-gray-600 w-6">
                  #{index + 1}
                </span>
                <p className="text-sm text-gray-300 hover:text-white transition">
                  {item.title}
                </p>
              </div>
              <span
                className={`text-xs font-medium ${getTrendColor(item.trend)}`}
              >
                {item.trend}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
