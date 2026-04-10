import { X, Bookmark, ExternalLink } from "lucide-react";

export default function SavedArticles({ isOpen, onClose, saved, setSaved }) {
  if (!isOpen) return null;

  const removeArticle = (id) => {
    setSaved((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60" onClick={onClose}></div>

      {/* Modal */}
      <div className="relative w-full max-w-2xl bg-[#0B1220] rounded-xl p-5 border border-gray-700 mx-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-5">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-yellow-400" />
            <h2 className="text-white font-semibold">Saved ({saved.length})</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-gray-800 transition"
          >
            <X className="w-4 h-4 text-gray-400" />
          </button>
        </div>

        {/* Empty State */}
        {saved.length === 0 ? (
          <div className="text-center py-12">
            <Bookmark className="mx-auto w-10 h-10 text-gray-600 mb-3" />
            <p className="text-gray-400">No saved articles</p>
            <p className="text-sm text-gray-500 mt-1">
              Bookmark articles to see them here
            </p>
          </div>
        ) : (
          /* Article List */
          <div className="space-y-3 max-h-[70vh] overflow-y-auto rounded-md">
            {saved.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 p-3 rounded-lg bg-gray-800/50 hover:bg-gray-800 transition-all duration-500"
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt=""
                  className="w-12 h-12 rounded-md object-cover shrink-0"
                />

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-blue-400 mb-0.5">
                    {item.category}
                  </p>
                  <p className="text-white text-sm font-medium line-clamp-1">
                    {item.title}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {item.handle} · {item.time}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex gap-2 justify-center items-center">
                  <button className="p-1.5 rounded-lg hover:bg-gray-700 transition-all duration-500 w-10 h-10 flex items-center justify-center">
                    <ExternalLink className="w-4 h-4 text-gray-400" />
                  </button>
                  <button
                    onClick={() => removeArticle(item.id)}
                    className="p-1.5 rounded-lg hover:bg-gray-700 transition-all duration-500 w-10 h-10 flex items-center justify-center"
                  >
                    <X className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
