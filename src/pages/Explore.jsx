import { useState } from "react";
import { useAppContext } from "../hooks/useAppContext";
import CryptoRow from "../components/crypto/CryptoRow";

const Explore = () => {
  const { cryptoAssets = [], watchlist } = useAppContext();
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("marketCap");
  const [sortDir, setSortDir] = useState("desc");
  const [filter, setFilter] = useState("all");

  const filters = ["all", "gainers", "losers", "watchlist"];

  const handleSort = (col) => {
    if (sortBy === col) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortBy(col); setSortDir("desc"); }
  };

  const parseMarketCap = (str) => {
    const n = parseFloat(str);
    if (str.includes("T")) return n * 1e12;
    if (str.includes("B")) return n * 1e9;
    if (str.includes("M")) return n * 1e6;
    return n;
  };

  const filtered = cryptoAssets
    .filter((a) => {
      const q = search.toLowerCase();
      const matchesSearch =
        a.name.toLowerCase().includes(q) || a.symbol.toLowerCase().includes(q);
      if (!matchesSearch) return false;
      if (filter === "gainers") return a.change > 0;
      if (filter === "losers") return a.change < 0;
      if (filter === "watchlist") return watchlist.includes(a.symbol);
      return true;
    })
    .sort((a, b) => {
      let aVal, bVal;
      if (sortBy === "name") { aVal = a.name; bVal = b.name; }
      else if (sortBy === "price") { aVal = a.price; bVal = b.price; }
      else if (sortBy === "change") { aVal = a.change; bVal = b.change; }
      else { aVal = parseMarketCap(a.marketCap); bVal = parseMarketCap(b.marketCap); }
      if (typeof aVal === "string") return sortDir === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      return sortDir === "asc" ? aVal - bVal : bVal - aVal;
    });

  const SortIcon = ({ col }) => {
    if (sortBy !== col) return <span className="text-gray-300 ml-1">↕</span>;
    return <span className="text-blue-600 ml-1">{sortDir === "asc" ? "↑" : "↓"}</span>;
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Explore crypto
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Buy, sell, and trade hundreds of cryptocurrencies
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          {/* Search */}
          <div className="relative flex-1 max-w-sm">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search assets..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition-all ${
                  filter === f
                    ? "bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm"
                    : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 dark:border-gray-700">
                <th className="py-3 px-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider w-10">#</th>
                <th
                  className="py-3 px-2 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider cursor-pointer hover:text-gray-600 select-none"
                  onClick={() => handleSort("name")}
                >
                  Name <SortIcon col="name" />
                </th>
                <th
                  className="py-3 px-4 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider cursor-pointer hover:text-gray-600 select-none"
                  onClick={() => handleSort("price")}
                >
                  Price <SortIcon col="price" />
                </th>
                <th
                  className="py-3 px-4 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider cursor-pointer hover:text-gray-600 select-none hidden sm:table-cell"
                  onClick={() => handleSort("change")}
                >
                  24h % <SortIcon col="change" />
                </th>
                <th
                  className="py-3 px-4 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider cursor-pointer hover:text-gray-600 select-none hidden md:table-cell"
                  onClick={() => handleSort("marketCap")}
                >
                  Market Cap <SortIcon col="marketCap" />
                </th>
                <th className="py-3 px-4 text-center text-xs font-semibold text-gray-400 uppercase tracking-wider hidden lg:table-cell">
                  7d Chart
                </th>
                <th className="py-3 px-4 w-12"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.length > 0 ? (
                filtered.map((asset, i) => (
                  <CryptoRow key={asset.symbol} asset={asset} rank={i + 1} />
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="py-16 text-center text-gray-400">
                    <svg className="w-12 h-12 mx-auto mb-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <p>No assets found</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-gray-400 mt-4 text-center">
          Prices update in real time. Data shown for educational purposes.
        </p>
      </div>
    </div>
  );
};

export default Explore;
