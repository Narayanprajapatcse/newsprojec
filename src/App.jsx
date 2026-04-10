import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Feed from "./components/Feed";
import SavedArticles from "./components/SavedArticles";
import RightPanel from "./components/RightPanel";

function App() {
  const [isSavedOpen, setIsSavedOpen] = useState(false);
  const [savedArticles, setSavedArticles] = useState([]);

  const toggleSaved = () => setIsSavedOpen((prev) => !prev);

  return (
    <div className="h-screen bg-[#020617] text-white overflow-hidden">
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full z-50 border-b border-gray-800/60 bg-[#020617]/80 backdrop-blur-md">
        <Navbar />
      </header>

      {/* Layout */}
      <div className="flex h-full pt-16">
        {/* Sidebar */}
        <aside className="w-64 border-r border-gray-800/60 hidden md:block">
          <Sidebar onOpenSaved={toggleSaved} saved={savedArticles} />
        </aside>

        {/* Feed */}
        <main className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
            <Feed saved={savedArticles} setSaved={setSavedArticles} />
          </div>
        </main>

        {/* Right Panel */}
        <aside className="w-80 border-l border-gray-800/60 hidden lg:block">
          <RightPanel />
        </aside>
      </div>

      {/* Saved Modal */}
      <SavedArticles
        isOpen={isSavedOpen}
        onClose={toggleSaved}
        saved={savedArticles}
        setSaved={setSavedArticles}
      />
    </div>
  );
}

export default App;
