import { Search, Moon, Sun, Bell, Menu, X, User } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export default function Navbar() {
  const [search, setSearch] = useState("");
  const [isDark, setIsDark] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, text: "New article: AI breakthroughs in 2026", read: false },
    { id: 2, text: "Your saved article has 50+ likes", read: false },
    { id: 3, text: "Weekly digest is ready", read: true },
  ]);

  const searchRef = useRef(null);
  const notificationRef = useRef(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Dark mode
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light") {
      setIsDark(false);
      document.documentElement.classList.remove("dark");
    } else {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDark(!isDark);
    if (isDark) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    }
  };

  // Click outside
  useEffect(() => {
    const handleClick = (e) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(e.target)
      ) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Keyboard shortcut (Ctrl+K)
  useEffect(() => {
    const handleKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const markAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  return (
    <>
      <nav className="bg-[#0B1220] border-b border-gray-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-600 text-white font-bold">
                N
              </div>
              <h1 className="text-white text-xl font-bold">
                News<span className="text-blue-500">Flow</span>
              </h1>
            </div>

            {/* Search - Desktop */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                <input
                  ref={searchRef}
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search... (Ctrl+K)"
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Right icons */}
            <div className="flex items-center gap-2">
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition"
              >
                {isDark ? (
                  <Sun className="w-5 h-5 text-yellow-400 cursor-pointer hover:brightness-110 transition-all duration-400 active:transform active:scale-0 ease-out" />
                ) : (
                  <Moon className="w-5 h-5 text-gray-300 cursor-pointer hover:brightness-110 transition-all duration-400 active:transform active:scale-0 ease-in" />
                )}
              </button>

              {/* Notifications */}
              <div className="relative" ref={notificationRef}>
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition"
                >
                  <Bell className="w-5 h-5 text-gray-300 cursor-pointer hover:brightness-110 transition-all duration-200" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-xs flex items-center justify-center text-white">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-72 bg-gray-800 rounded-lg border border-gray-700 z-50">
                    <div className="p-3 border-b border-gray-700 flex justify-between">
                      <h3 className="text-white font-semibold ">
                        Notifications
                      </h3>
                      <button
                        onClick={markAllRead}
                        className="text-xs text-blue-400 hover:text-blue-600 cursor-pointer hover:brightness-110 transition-all duration-200"
                      >
                        Mark all read
                      </button>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <p className="p-4 text-center text-gray-400">
                          No notifications
                        </p>
                      ) : (
                        notifications.map((n) => (
                          <div
                            key={n.id}
                            className={`transition-all duration-300 ease-out text-gray-400 hover:bg-gray-800 hover:text-white cursor-pointer p-3 border-b border-gray-700 ${!n.read ? "bg-blue-500/10" : ""} transition-all duration-500`}
                          >
                            <p className="text-sm text-gray-300">{n.text}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Profile */}
              <button className="w-8 h-8 rounded-full bg-linear-to-r from-blue-500 to-purple-500 text-white font-semibold cursor-pointer hover:brightness-110 transition-all duration-200">
                U
              </button>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-lg bg-gray-800"
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile search */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0B1220] p-4 border-b border-gray-800">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-white"
            />
          </div>
        </div>
      )}
    </>
  );
}
