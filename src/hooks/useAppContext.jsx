import { createContext, useContext, useState, useEffect } from "react";
import { api } from "../api";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [watchlist, setWatchlist] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [cryptoAssets, setCryptoAssets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      // Try to get logged in user
      try {
        const userData = await api.getMe();
        if (userData && userData._id) {
          setUser(userData);
          setWatchlist(userData.watchlist || []);
          setPortfolio(userData.portfolio || []);
        }
      } catch {
        // Not logged in, that's fine
      }

      // Load crypto assets from backend
      try {
        const assets = await api.getAssets();
        if (Array.isArray(assets)) setCryptoAssets(assets);
      } catch {
        // Keep empty
      }

      setLoading(false);
    };

    init();
  }, []);

  const login = (userData) => {
    setUser(userData);
    setWatchlist(userData.watchlist || []);
    setPortfolio(userData.portfolio || []);
  };

  const logout = async () => {
    try { await api.logout(); } catch { /* ignore */ }
    setUser(null);
    setWatchlist([]);
    setPortfolio([]);
  };

  const toggleWatchlist = async (symbol) => {
    try {
      if (user) {
        const res = await api.toggleWatchlist(symbol);
        if (res.watchlist) setWatchlist(res.watchlist);
      } else {
        setWatchlist((prev) =>
          prev.includes(symbol)
            ? prev.filter((s) => s !== symbol)
            : [...prev, symbol]
        );
      }
    } catch {
      console.error("Failed to toggle watchlist");
    }
  };

  // Show loading spinner while initializing
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500 text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        watchlist,
        portfolio,
        cryptoAssets,
        loading,
        login,
        logout,
        toggleWatchlist,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
export default useAppContext;
