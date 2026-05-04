import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAppContext } from "../hooks/useAppContext";
import Button from "../components/common/Button";

const AssetDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cryptoAssets = [], watchlist, toggleWatchlist, user } = useAppContext();
  const [buyAmount, setBuyAmount] = useState("");
  const [activeTab, setActiveTab] = useState("buy");
  const [showSuccess, setShowSuccess] = useState(false);

  // Find by symbol (id in URL is the symbol)
  const asset = cryptoAssets.find(
    (a) => a.symbol.toLowerCase() === id?.toLowerCase()
  );

  if (!asset) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Asset not found</h2>
          <Button onClick={() => navigate("/explore")}>Back to Explore</Button>
        </div>
      </div>
    );
  }

  const isPositive = asset.change >= 0;
  const isWatched = watchlist.includes(asset.symbol);

  const formatPrice = (price) => {
    if (!price) return "$0.00";
    if (price >= 1000) return `$${price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    if (price >= 1) return `$${price.toFixed(2)}`;
    return `$${price.toFixed(4)}`;
  };

  const usdValue = buyAmount ? (parseFloat(buyAmount) || 0) : 0;
  const cryptoValue = usdValue / asset.price;

  const handleTrade = () => {
    if (!user) { navigate("/signin"); return; }
    setShowSuccess(true);
    setBuyAmount("");
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const stats = [
    { label: "Market cap", value: `$${asset.marketCap}` },
    { label: "24h volume", value: `$${asset.volume}` },
    { label: "24h change", value: `${isPositive ? "+" : ""}${asset.change.toFixed(2)}%`, positive: isPositive },
    { label: "Symbol", value: asset.symbol },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 mb-6 text-sm transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header Card */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-white text-lg font-bold">
                    {asset.symbol.charAt(0)}
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{asset.name}</h1>
                    <span className="text-gray-400 text-sm">{asset.symbol}</span>
                  </div>
                </div>
                <button
                  onClick={() => toggleWatchlist(asset.symbol)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all ${
                    isWatched
                      ? "border-yellow-300 text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20"
                      : "border-gray-200 dark:border-gray-600 text-gray-500 hover:border-gray-300"
                  }`}
                >
                  ★ {isWatched ? "Watching" : "Watch"}
                </button>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                  {formatPrice(asset.price)}
                </div>
                <div className={`flex items-center gap-2 text-sm font-medium ${isPositive ? "text-green-500" : "text-red-500"}`}>
                  <span>{isPositive ? "▲" : "▼"}</span>
                  <span>{isPositive ? "+" : ""}{asset.change.toFixed(2)}% today</span>
                </div>
              </div>

              {/* Simple chart placeholder */}
              <div className="bg-gray-50 dark:bg-gray-700/30 rounded-xl p-4 h-32 flex items-center justify-center">
                <p className="text-gray-400 text-sm">Price chart coming soon</p>
              </div>
            </div>

            {/* Stats */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
              <h2 className="font-bold text-gray-900 dark:text-white mb-4">Market stats</h2>
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="p-4 bg-gray-50 dark:bg-gray-700/40 rounded-xl">
                    <p className="text-xs text-gray-400 mb-1">{stat.label}</p>
                    <p className={`font-semibold text-sm ${
                      stat.positive !== undefined
                        ? stat.positive ? "text-green-500" : "text-red-500"
                        : "text-gray-900 dark:text-white"
                    }`}>
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Trade Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6 sticky top-24">
              <h2 className="font-bold text-gray-900 dark:text-white mb-4">Trade {asset.symbol}</h2>

              {/* Tabs */}
              <div className="flex gap-1 bg-gray-100 dark:bg-gray-700 p-1 rounded-xl mb-6">
                {["buy", "sell"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-2 rounded-lg text-sm font-semibold capitalize transition-all ${
                      activeTab === tab
                        ? "bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm"
                        : "text-gray-500"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {showSuccess && (
                <div className="mb-4 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl">
                  <p className="text-sm text-green-700 dark:text-green-400 font-medium">
                    ✓ Order placed successfully!
                  </p>
                </div>
              )}

              {/* Amount Input */}
              <div className="mb-4">
                <label className="text-xs text-gray-400 font-medium block mb-1.5">
                  {activeTab === "buy" ? "Spend (USD)" : "Sell amount (USD)"}
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
                  <input
                    type="number"
                    value={buyAmount}
                    onChange={(e) => setBuyAmount(e.target.value)}
                    placeholder="0.00"
                    min="0"
                    className="w-full pl-8 pr-16 py-3.5 border border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg font-semibold"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">USD</span>
                </div>
              </div>

              {/* Quick amounts */}
              <div className="grid grid-cols-4 gap-2 mb-4">
                {[25, 50, 100, 200].map((amt) => (
                  <button
                    key={amt}
                    onClick={() => setBuyAmount(String(amt))}
                    className="py-2 text-xs font-medium text-blue-600 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    ${amt}
                  </button>
                ))}
              </div>

              {/* Preview */}
              {usdValue > 0 && (
                <div className="mb-4 p-4 bg-gray-50 dark:bg-gray-700/40 rounded-xl space-y-2 text-sm">
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>You {activeTab === "buy" ? "get" : "send"}</span>
                    <span className="font-medium text-gray-900 dark:text-white">
                      {cryptoValue.toFixed(6)} {asset.symbol}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Price</span>
                    <span>{formatPrice(asset.price)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Fee (~1.49%)</span>
                    <span>${(usdValue * 0.0149).toFixed(2)}</span>
                  </div>
                  <div className="border-t border-gray-200 dark:border-gray-600 pt-2 flex justify-between font-semibold text-gray-900 dark:text-white">
                    <span>Total</span>
                    <span>${(usdValue * 1.0149).toFixed(2)}</span>
                  </div>
                </div>
              )}

              <Button
                fullWidth
                size="lg"
                variant={activeTab === "sell" ? "danger" : "primary"}
                onClick={handleTrade}
                disabled={!buyAmount || parseFloat(buyAmount) <= 0}
              >
                {user
                  ? `${activeTab === "buy" ? "Buy" : "Sell"} ${asset.symbol}`
                  : "Sign in to trade"}
              </Button>

              <p className="text-xs text-gray-400 mt-3 text-center">
                This is a demo. No real transactions occur.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssetDetail;
