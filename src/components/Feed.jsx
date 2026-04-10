import { useEffect, useState, useRef, useCallback, useMemo } from "react";
import {
  Filter,
  TrendingUp,
  Clock,
  Grid3x3,
  List,
  ChevronDown,
  RefreshCw,
  AlertCircle,
} from "lucide-react";
import FeedCard from "./FeedCard";

export default function Feed({ saved, setSaved }) {
  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("latest");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [readingHistory, setReadingHistory] = useState([]);

  const observerRef = useRef(null);
  const isFetching = useRef(false);
  const containerRef = useRef(null);
  const filterRef = useRef(null);

  const categories = useMemo(
    () => [
      { id: "all", label: "All", icon: "🌐" },
      { id: "technology", label: "Technology", icon: "💻" },
      { id: "science", label: "Science", icon: "🔬" },
      { id: "business", label: "Business", icon: "📈" },
      { id: "health", label: "Health", icon: "🏥" },
      { id: "entertainment", label: "Entertainment", icon: "🎬" },
    ],
    [],
  );

  const fetchArticles = useCallback(async () => {
    if (isFetching.current || !hasMore) return;

    isFetching.current = true;
    setLoading(true);
    setError(null);

    try {
      await new Promise((res) => setTimeout(res, 800));

      const categories_map = {
        technology: ["TECHNOLOGY", "AI", "Gadgets"],
        science: ["SCIENCE", "Space", "Research"],
        business: ["BUSINESS", "Finance", "Startups"],
        health: ["HEALTH", "Wellness", "Medicine"],
        entertainment: ["ENTERTAINMENT", "Movies", "Music"],
        all: ["TECHNOLOGY", "SCIENCE", "BUSINESS", "HEALTH", "ENTERTAINMENT"],
      };

      const selectedCategories = categories_map[filter] || categories_map.all;

      const newData = Array.from({ length: 5 }, (_, idx) => {
        const category =
          selectedCategories[
            Math.floor(Math.random() * selectedCategories.length)
          ];
        const isTrending = Math.random() > 0.7;

        return {
          id: crypto.randomUUID(),
          title: getRandomTitle(category),
          source: getRandomSource(),
          handle: `@${getRandomSource().toLowerCase().replace(/\s/g, "")}`,
          time: getRandomTime(),
          category: category,
          image: `https://picsum.photos/seed/${Date.now() + idx}/400/200`,
          views: Math.floor(Math.random() * 10000) + 100,
          likes: Math.floor(Math.random() * 500) + 10,
          comments: Math.floor(Math.random() * 100),
          isTrending: isTrending,
          trendingScore: isTrending ? Math.floor(Math.random() * 1000) : 0,
          readTime: Math.floor(Math.random() * 15) + 3,
          summary:
            "This is a summary of the article that gives readers a quick overview of what to expect...",
        };
      });

      let sortedData = [...newData];
      if (sortBy === "trending") {
        sortedData.sort((a, b) => b.trendingScore - a.trendingScore);
      } else if (sortBy === "oldest") {
        sortedData.sort((a, b) => a.time.localeCompare(b.time));
      }

      if (searchTerm) {
        sortedData = sortedData.filter(
          (article) =>
            article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            article.source.toLowerCase().includes(searchTerm.toLowerCase()),
        );
      }

      setArticles((prev) => {
        const newArticles = page === 1 ? sortedData : [...prev, ...sortedData];
        setHasMore(newArticles.length < 50);
        return newArticles;
      });

      setLoading(false);
      isFetching.current = false;
    } catch (err) {
      setError("Failed to load articles. Please try again.");
      setLoading(false);
      isFetching.current = false;
    }
  }, [page, filter, sortBy, searchTerm, hasMore]);

  useEffect(() => {
    setArticles([]);
    setPage(1);
    setHasMore(true);
    fetchArticles();
  }, [filter, sortBy]);

  useEffect(() => {
    if (page > 1) {
      fetchArticles();
    }
  }, [page, fetchArticles]);

  const lastElementRef = useCallback(
    (node) => {
      if (loading || !hasMore) return;

      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && !isFetching.current && hasMore) {
            setPage((prev) => prev + 1);
          }
        },
        {
          root: containerRef.current,
          rootMargin: "100px",
          threshold: 0.1,
        },
      );

      if (node) observerRef.current.observe(node);
    },
    [loading, hasMore],
  );

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        setShowFilters(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSave = useCallback(
    (article) => {
      setSaved((prev) => {
        const exists = prev.find((a) => a.id === article.id);
        if (exists) {
          return prev.filter((a) => a.id !== article.id);
        } else {
          return [...prev, article];
        }
      });
    },
    [setSaved],
  );

  const handleArticleClick = useCallback((article) => {
    setReadingHistory((prev) => {
      const filtered = prev.filter((a) => a.id !== article.id);
      return [article, ...filtered].slice(0, 20);
    });
  }, []);

  const handleRefresh = useCallback(() => {
    setArticles([]);
    setPage(1);
    setHasMore(true);
    fetchArticles();
  }, [fetchArticles]);

  const getSortIcon = () => {
    switch (sortBy) {
      case "trending":
        return <TrendingUp className="w-4 h-4" />;
      case "oldest":
        return <Clock className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div ref={containerRef} className="h-full overflow-y-auto">
      <div className="px-4 md:px-6 py-6 max-w-7xl">
        {/* Header */}
        <div className="sticky top-0 bg-[#020617]/95 backdrop-blur-md z-40 pb-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold bg-linear-to-r from-white to-blue-400 bg-clip-text text-transparent">
                Your Feed
              </h2>
              <p className="text-gray-400 text-sm mt-1">
                Stay updated with the latest news
              </p>
            </div>

            <div className="flex items-center gap-2">
              {/* Search Input */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 w-48 md:w-64 transition-all duration-200 hover:border-gray-500"
                />
              </div>

              {/* Refresh Button */}
              <button
                onClick={handleRefresh}
                className="p-2 rounded-lg bg-gray-800/50 hover:bg-gray-700 hover:scale-105 active:scale-95 transition-all duration-200"
              >
                <RefreshCw
                  className={`w-5 h-5 text-gray-400 transition-all duration-200 ${loading ? "animate-spin" : "group-hover:rotate-180"}`}
                />
              </button>

              {/* Filter Button */}
              <div className="relative" ref={filterRef}>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-800/50 hover:bg-gray-700 hover:scale-105 active:scale-95 transition-all duration-200"
                >
                  <Filter className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-300 hidden sm:inline">
                    Filters
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-400 transition-all duration-200 ${showFilters ? "rotate-180" : ""}`}
                  />
                </button>

                {/* Filter Dropdown */}
                {showFilters && (
                  <div className="absolute right-0 mt-2 w-64 bg-gray-800 rounded-lg shadow-xl border border-gray-700 z-50 animate-fadeIn">
                    <div className="p-4">
                      <label className="text-xs text-gray-400 mb-2 block">
                        Category
                      </label>
                      <div className="grid grid-cols-2 gap-2 mb-4">
                        {categories.map((cat) => (
                          <button
                            key={cat.id}
                            onClick={() => setFilter(cat.id)}
                            className={`px-2 py-1 text-xs rounded transition-all duration-200 hover:scale-105 active:scale-95 ${
                              filter === cat.id
                                ? "bg-blue-600 text-white"
                                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                            }`}
                          >
                            {cat.icon} {cat.label}
                          </button>
                        ))}
                      </div>

                      <label className="text-xs text-gray-400 mb-2 block">
                        Sort By
                      </label>
                      <div className="flex gap-2">
                        {["latest", "trending", "oldest"].map((sort) => (
                          <button
                            key={sort}
                            onClick={() => setSortBy(sort)}
                            className={`flex-1 px-2 py-1 text-xs rounded transition-all duration-200 hover:scale-105 active:scale-95 capitalize ${
                              sortBy === sort
                                ? "bg-blue-600 text-white"
                                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                            }`}
                          >
                            {sort}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* View Mode Toggle */}
              <div className="flex gap-1 bg-gray-800/30 rounded-lg p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-1.5 rounded transition-all duration-200 hover:scale-105 active:scale-95 ${
                    viewMode === "grid"
                      ? "bg-gray-700 text-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  <Grid3x3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-1.5 rounded transition-all duration-200 hover:scale-105 active:scale-95 ${
                    viewMode === "list"
                      ? "bg-gray-700 text-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="flex justify-between items-center text-sm border-b border-gray-800 pb-3">
            <span className="text-gray-400">
              Showing{" "}
              <span className="text-white font-semibold">
                {articles.length}
              </span>{" "}
              articles
              {filter !== "all" && (
                <span>
                  {" "}
                  in <span className="text-blue-400">{filter}</span>
                </span>
              )}
            </span>
            {sortBy !== "latest" && (
              <span className="flex items-center gap-1 text-gray-400">
                {getSortIcon()}
                Sorted by {sortBy}
              </span>
            )}
          </div>
        </div>

        {/* Error State */}
        {error && (
          <div className="flex items-center justify-center gap-2 p-4 bg-red-500/10 border border-red-500/20 rounded-lg mb-6 animate-slideIn">
            <AlertCircle className="w-5 h-5 text-red-400" />
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {/* Feed Grid/List */}
        <div
          className={`mt-6 ${
            viewMode === "grid"
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6"
              : "flex flex-col gap-4"
          }`}
        >
          {articles.map((item, index) => {
            const isLast = index === articles.length - 1;
            const isFirstInView = index === 0;

            return (
              <FeedCard
                key={item.id}
                item={item}
                refProp={isLast ? lastElementRef : null}
                onSave={handleSave}
                onArticleClick={handleArticleClick}
                saved={saved}
                viewMode={viewMode}
                isPriority={isFirstInView}
              />
            );
          })}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-4"></div>
            <p className="text-gray-400 text-sm">Loading more articles...</p>
          </div>
        )}

        {/* End of Feed */}
        {!hasMore && articles.length > 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-sm">
              You've reached the end of the feed
            </p>
            <button
              onClick={handleRefresh}
              className="mt-2 text-blue-400 text-sm hover:text-blue-300 hover:scale-105 active:scale-95 transition-all duration-200"
            >
              Refresh for new content
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && articles.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4 animate-bounce">📭</div>
            <p className="text-gray-400 text-lg">No articles found</p>
            <p className="text-gray-500 text-sm mt-2">
              Try adjusting your filters or refresh
            </p>
            <button
              onClick={() => {
                setFilter("all");
                setSortBy("latest");
                setSearchTerm("");
              }}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 hover:scale-105 active:scale-95 transition-all duration-200"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Helper functions (same as before)
function getRandomTitle(category) {
  const titles = {
    TECHNOLOGY: [
      "Apple Announces Revolutionary AI Features Coming to iPhone 16 Pro",
      "Google's Quantum Computer Achieves Quantum Supremacy",
      "Microsoft Unveils Next-Gen HoloLens with Neural Interface",
      "Tesla's New Battery Tech Promises 1000km Range",
    ],
    SCIENCE: [
      "Scientists Discover New Exoplanet in Habitable Zone",
      "Breakthrough in Fusion Energy Brings Unlimited Power Closer",
      "CRISPR Gene Editing Successfully Treats Genetic Disorder",
      "New Species of Deep-Sea Creature Found in Mariana Trench",
    ],
    BUSINESS: [
      "Global Markets Hit Record Highs as Tech Sector Booms",
      "Startup Raises $500M for AI-Powered Logistics",
      "Merger Creates World's Largest Renewable Energy Company",
      "Cryptocurrency Regulation Shakes Up Financial Industry",
    ],
    HEALTH: [
      "New Vaccine Shows Promise Against Multiple Cancer Types",
      "AI Diagnoses Diseases with 99% Accuracy",
      "Breakthrough in Alzheimer's Treatment Reverses Symptoms",
      "Telemedicine Revolutionizes Healthcare Access",
    ],
    ENTERTAINMENT: [
      "Streaming Giant Announces Record-Breaking Original Series",
      "Blockbuster Movie Breaks Box Office Records",
      "Music Festival Draws Record Crowd of 500,000",
      "Gaming Company Releases Most Anticipated Title of the Year",
    ],
  };

  const categoryTitles = titles[category] || titles.TECHNOLOGY;
  return categoryTitles[Math.floor(Math.random() * categoryTitles.length)];
}

function getRandomSource() {
  const sources = [
    "Tech Insider",
    "Wired",
    "The Verge",
    "TechCrunch",
    "CNET",
    "Scientific American",
    "Nature",
    "BBC Science",
    "National Geographic",
    "Bloomberg",
    "Reuters",
    "Financial Times",
    "WSJ",
    "Healthline",
    "WebMD",
    "Medical News Today",
    "Variety",
    "Hollywood Reporter",
    "Billboard",
    "IGN",
  ];
  return sources[Math.floor(Math.random() * sources.length)];
}

function getRandomTime() {
  const times = [
    "2h ago",
    "4h ago",
    "6h ago",
    "8h ago",
    "12h ago",
    "1d ago",
    "2d ago",
    "3d ago",
  ];
  return times[Math.floor(Math.random() * times.length)];
}
