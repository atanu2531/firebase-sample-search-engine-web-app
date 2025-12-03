import React, { useState, useEffect, useRef } from 'react';
import { HashRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { LogoIcon, SearchIcon, SparklesIcon, HistoryIcon, ArrowRightIcon } from './components/Icons';
import { performSearch } from './services/geminiService';
import { SearchResult, SearchState, HistoryItem } from './types';
import { Markdown } from './components/Markdown';
import { SourceCard } from './components/SourceCard';
import { ResultsSkeleton } from './components/Skeleton';

// --- Helper Components ---

const Header = ({ compact = false }: { compact?: boolean }) => {
  const navigate = useNavigate();
  return (
    <header className={`flex items-center justify-between px-6 py-4 ${compact ? 'border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50' : 'absolute top-0 w-full z-10'}`}>
      <button onClick={() => navigate('/')} className="flex items-center gap-2 group">
        <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30 group-hover:scale-105 transition-transform">
          <LogoIcon className="w-5 h-5" />
        </div>
        <span className={`font-bold text-lg tracking-tight ${compact ? 'text-white' : 'text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400'}`}>
          Lumina
        </span>
      </button>
      <div className="flex items-center gap-4">
        {/* Placeholder for future user auth or settings */}
      </div>
    </header>
  );
};

const SearchInput = ({ 
  initialValue = "", 
  onSearch, 
  centered = false 
}: { 
  initialValue?: string, 
  onSearch: (q: string) => void, 
  centered?: boolean 
}) => {
  const [value, setValue] = useState(initialValue);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) onSearch(value.trim());
  };

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  // Focus on mount if centered (Hero)
  useEffect(() => {
    if (centered) {
      inputRef.current?.focus();
    }
  }, [centered]);

  return (
    <form 
      onSubmit={handleSubmit}
      className={`relative group w-full ${centered ? 'max-w-2xl' : 'max-w-3xl'}`}
    >
      <div className={`absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity duration-500 ${centered ? 'visible' : 'invisible'}`}></div>
      <div className={`relative flex items-center bg-slate-900/80 border border-slate-700/50 rounded-full shadow-2xl backdrop-blur-sm transition-all duration-300 focus-within:border-indigo-500/50 focus-within:bg-slate-900 focus-within:shadow-indigo-500/10 ${centered ? 'h-14 md:h-16 px-6' : 'h-12 px-4'}`}>
        <SearchIcon className={`text-slate-400 mr-3 ${centered ? 'w-6 h-6' : 'w-5 h-5'}`} />
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Ask anything..."
          className={`bg-transparent w-full text-white placeholder-slate-500 focus:outline-none ${centered ? 'text-lg' : 'text-base'}`}
        />
        {value && (
          <button 
            type="submit"
            className={`flex items-center justify-center rounded-full bg-indigo-600 hover:bg-indigo-500 text-white transition-all ${centered ? 'w-10 h-10 ml-2' : 'w-8 h-8 ml-2'}`}
          >
            <ArrowRightIcon className="w-5 h-5" />
          </button>
        )}
      </div>
    </form>
  );
};

// --- Pages ---

const HeroPage = () => {
  const navigate = useNavigate();
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('searchHistory');
    if (saved) {
      setHistory(JSON.parse(saved).slice(0, 4));
    }
  }, []);

  const handleSearch = (query: string) => {
    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-slate-950">
      {/* Background Ambience */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-900/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-900/10 rounded-full blur-[120px]" />

      <Header />

      <main className="flex-1 flex flex-col items-center justify-center px-4 relative z-10">
        <div className="text-center mb-10 space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/50 border border-slate-800 text-xs font-medium text-indigo-400 mb-4 animate-fade-in-up">
            <SparklesIcon className="w-3 h-3" />
            <span>Powered by Gemini 2.5 Flash</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-2">
            Where knowledge <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">begins.</span>
          </h1>
          <p className="text-lg text-slate-400">
            Real-time search grounded in the world's information.
          </p>
        </div>

        <div className="w-full flex flex-col items-center gap-8">
          <SearchInput onSearch={handleSearch} centered />

          {history.length > 0 && (
            <div className="w-full max-w-2xl mt-8">
              <div className="flex items-center gap-2 text-sm text-slate-500 mb-3 px-4">
                <HistoryIcon className="w-4 h-4" />
                <span>Recent Searches</span>
              </div>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                {history.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleSearch(item.query)}
                    className="px-4 py-2 rounded-full bg-slate-900/50 border border-slate-800 text-slate-300 text-sm hover:bg-slate-800 hover:border-slate-700 transition-all"
                  >
                    {item.query}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="py-6 text-center text-slate-600 text-sm">
        <p>&copy; {new Date().getFullYear()} Lumina Search. Built with Gemini API.</p>
      </footer>
    </div>
  );
};

const ResultsPage = () => {
  const [searchState, setSearchState] = useState<SearchState>({ status: 'idle', data: null, error: null });
  const [query, setQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get('q');
    if (q) {
      setQuery(q);
      performSearchAction(q);
    }
  }, [location.search]);

  const performSearchAction = async (q: string) => {
    setSearchState({ status: 'loading', data: null, error: null });
    
    // Update history
    const historyItem: HistoryItem = { id: Date.now().toString(), query: q, timestamp: Date.now() };
    const saved = localStorage.getItem('searchHistory');
    let newHistory = saved ? JSON.parse(saved) : [];
    newHistory = [historyItem, ...newHistory.filter((h: HistoryItem) => h.query !== q)].slice(0, 10);
    localStorage.setItem('searchHistory', JSON.stringify(newHistory));

    try {
      const result = await performSearch(q);
      setSearchState({ status: 'success', data: result, error: null });
    } catch (err: any) {
      setSearchState({ status: 'error', data: null, error: err.message });
    }
  };

  const handleNewSearch = (newQuery: string) => {
    navigate(`/search?q=${encodeURIComponent(newQuery)}`);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Header compact />
      
      {/* Top Search Bar Area */}
      <div className="bg-slate-950/80 backdrop-blur border-b border-slate-800/50 sticky top-[73px] z-40 py-4 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <SearchInput initialValue={query} onSearch={handleNewSearch} />
        </div>
      </div>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8">
        {searchState.status === 'loading' && <ResultsSkeleton />}
        
        {searchState.status === 'error' && (
          <div className="p-6 rounded-lg bg-red-950/30 border border-red-900/50 text-red-200">
            <h3 className="font-semibold mb-2">Something went wrong</h3>
            <p>{searchState.error}</p>
            <button onClick={() => performSearchAction(query)} className="mt-4 px-4 py-2 bg-red-900/50 hover:bg-red-900 rounded-md text-sm transition-colors">Try Again</button>
          </div>
        )}

        {searchState.status === 'success' && searchState.data && (
          <div className="animate-fade-in">
            {/* Sources Section */}
            {searchState.data.sources.length > 0 && (
              <section className="mb-8">
                <div className="flex items-center gap-2 mb-4 text-slate-400 text-sm font-medium uppercase tracking-wider">
                  <div className="w-1 h-4 bg-indigo-500 rounded-full"></div>
                  Sources
                </div>
                {/* Horizontal Scroll for Sources */}
                <div className="flex overflow-x-auto gap-4 pb-4 -mx-4 px-4 scrollbar-hide">
                  {searchState.data.sources.map((source, idx) => (
                    <div key={idx} className="shrink-0 h-[140px]">
                        <SourceCard source={source} index={idx} />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Answer Section */}
            <section>
              <div className="flex items-center gap-2 mb-4 text-slate-400 text-sm font-medium uppercase tracking-wider">
                <div className="w-1 h-4 bg-purple-500 rounded-full"></div>
                Lumina Overview
              </div>
              <div className="bg-slate-900/40 border border-slate-800/60 rounded-2xl p-6 md:p-8 shadow-sm">
                <Markdown content={searchState.data.answer} />
              </div>
            </section>
            
            <div className="mt-12 pt-8 border-t border-slate-800 text-center text-slate-600 text-sm">
              <p>Generative AI can make mistakes. Verify important information.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

// --- App Router ---

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HeroPage />} />
        <Route path="/search" element={<ResultsPage />} />
      </Routes>
    </HashRouter>
  );
};

export default App;