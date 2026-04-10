import { useState } from "react";
import { Heart, Share2, Bookmark, Sparkles, X, Check } from "lucide-react";

export default function FeedCard({ item, refProp, onSave, saved }) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(item.likes || 12500);
  const [toast, setToast] = useState(null);
  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const isSaved = saved.some((a) => a.id === item.id);

  const handleLike = () => {
    setLiked((prev) => !prev);
    setLikes((prev) => (liked ? prev - 1 : prev + 1));
  };

  const handleSave = () => {
    onSave(item);
    setToast(isSaved ? "unsaved" : "saved");
    setTimeout(() => setToast(null), 2000);
  };

  const handleShare = () => {
    setShowShareModal(true);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setToast("shared");
    setTimeout(() => {
      setShowShareModal(false);
      setCopied(false);
    }, 1500);
    setTimeout(() => setToast(null), 2000);
  };

  const handleAIPov = () => {
    alert("AI POV: " + item.title);
  };

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
    if (num >= 1000) return (num / 1000).toFixed(1) + "k";
    return num.toString();
  };

  return (
    <>
      {/* Card - Square aspect ratio */}
      <div
        ref={refProp}
        className="group bg-[#0B1220] rounded-xl p-4 
        border border-gray-800 
        hover:border-gray-600 hover:shadow-lg hover:shadow-blue-500/10
        transition-all duration-300 ease-out
        hover:-translate-y-1
        flex flex-col
        aspect-square
        w-full"
      >
        {/* Header */}
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-full bg-linear-to-r from-blue-500 to-purple-500 
              flex items-center justify-center font-semibold text-white text-sm
              transition-transform duration-300 group-hover:scale-105"
            >
              {item.source?.[0] || "N"}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-white text-sm truncate hover:text-blue-400 transition-colors">
                {item.source}
              </p>
              <p className="text-xs text-gray-400">
                {item.handle} · {item.time}
              </p>
            </div>
          </div>
          <span
            className="text-xs bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded-full font-medium
            transition-all duration-300 hover:bg-blue-500/20 hover:scale-105 shrink-0"
          >
            {item.category}
          </span>
        </div>

        {/* Image - Square crop */}
        <div className="w-full aspect-square overflow-hidden rounded-lg mb-3 bg-gray-800">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover 
              transition-all duration-500 ease-out
              group-hover:scale-110"
            loading="lazy"
          />
        </div>

        {/* Title */}
        <h3
          className="text-sm font-semibold mb-2 leading-snug text-white 
          hover:text-blue-400 transition-colors duration-300 cursor-pointer
          line-clamp-2"
        >
          {item.title}
        </h3>

        {/* Description - shorter for square card */}
        <p className="text-gray-400 text-xs mb-3 line-clamp-2 leading-relaxed">
          {item.summary || "Latest updates and insights from the industry..."}
        </p>

        {/* Actions */}
        <div className="flex justify-between items-center text-gray-400 border-t border-gray-800 pt-3 mt-auto">
          <div className="flex items-center gap-3">
            {/* Like Button */}
            <button
              onClick={handleLike}
              className={`flex items-center gap-1 transition-all duration-200 
                hover:scale-110 active:scale-95
                ${liked ? "text-red-500" : "hover:text-red-500"}`}
              aria-label="Like"
            >
              <Heart
                className={`w-4 h-4 transition-all duration-200 
                ${liked ? "fill-red-500" : ""}`}
              />
              <span className="text-xs">{formatNumber(likes)}</span>
            </button>

            {/* Share Button */}
            <button
              onClick={handleShare}
              className="flex items-center gap-1 transition-all duration-200 
                hover:scale-110 active:scale-95 hover:text-green-500"
              aria-label="Share"
            >
              <Share2 className="w-4 h-4" />
            </button>

            {/* AI POV Button */}
            <button
              onClick={handleAIPov}
              className="flex items-center gap-1 transition-all duration-200 
                hover:scale-110 active:scale-95 hover:text-purple-400"
              aria-label="AI Perspective"
            >
              <Sparkles className="w-4 h-4" />
            </button>
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            className={`transition-all duration-200 
              hover:scale-110 active:scale-95
              ${isSaved ? "text-blue-400" : "hover:text-yellow-400"}`}
            aria-label="Save"
          >
            <Bookmark
              className={`w-4 h-4 transition-all duration-200 
              ${isSaved ? "fill-blue-400" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Share Modal - Only Copy Link */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm 
              transition-all duration-300 animate-fadeIn"
            onClick={() => setShowShareModal(false)}
          />
          <div
            className="relative bg-[#0B1220] p-5 rounded-xl border border-gray-700 w-72 
            shadow-2xl animate-slideUp"
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-white font-semibold">Share Article</h2>
              <button
                onClick={() => setShowShareModal(false)}
                className="p-1 rounded-lg hover:bg-gray-800 transition-all duration-200 hover:rotate-90"
              >
                <X className="w-4 h-4 text-gray-400" />
              </button>
            </div>

            {/* Only Copy Link Option */}
            <button
              onClick={handleCopyLink}
              className="w-full flex items-center justify-center gap-2 bg-gray-800/50 p-3 rounded-lg 
                hover:bg-gray-700 hover:scale-105 active:scale-95 
                transition-all duration-200 text-gray-300 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-green-400" />
                  Copied!
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" />
                  Copy Link
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 
          animate-slideUpFade"
        >
          <div
            className="bg-gray-900 text-white px-4 py-2 rounded-lg 
            shadow-xl border border-gray-700 backdrop-blur-sm
            flex items-center gap-2 text-sm"
          >
            {toast === "saved" && (
              <>
                <Bookmark className="w-4 h-4 fill-blue-400 text-blue-400" />
                <span>Saved to bookmarks</span>
              </>
            )}
            {toast === "unsaved" && (
              <>
                <X className="w-4 h-4 text-red-400" />
                <span>Removed from bookmarks</span>
              </>
            )}
            {toast === "shared" && (
              <>
                <Share2 className="w-4 h-4 text-green-400" />
                <span>Link copied!</span>
              </>
            )}
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes slideUpFade {
          from {
            opacity: 0;
            transform: translate(-50%, 20px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }

        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }

        .animate-slideUpFade {
          animation: slideUpFade 0.3s ease-out;
        }
      `}</style>
    </>
  );
}
