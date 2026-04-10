import { Bookmark, Flame } from "lucide-react";

export default function QuickLinks({ onOpenSaved, savedCount }) {
  return (
    <div>
      <p className="text-gray-500 text-xs px-2 font-semibold mb-3 tracking-wider">
        QUICK LINKS
      </p>

      <div className="space-y-1">
        {/* Saved Articles */}
        <button
          onClick={() => onOpenSaved?.()}
          className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors duration-500"
        >
          <div className="flex items-center gap-3 ">
            <Bookmark className="w-4 h-4" />
            <span className="text-sm">Saved</span>
          </div>

          {savedCount > 0 && (
            <span className="bg-yellow-500 text-black text-xs px-2 py-0.5 rounded-full font-medium">
              {savedCount}
            </span>
          )}
        </button>

        {/* Trending */}
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors duration-500">
          <Flame className="w-4 h-4" />
          <span className="text-sm">Trending</span>
        </button>
      </div>
    </div>
  );
}
