import { useNavigate } from "react-router-dom";

const CryptoCard = ({ asset }) => {
  const navigate = useNavigate();
  const isPositive = asset.change >= 0;

  const formatPrice = (price) => {
    if (price >= 1000) return `$${price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    if (price >= 1) return `$${price.toFixed(2)}`;
    return `$${price.toFixed(4)}`;
  };

  return (
    <div
      onClick={() => navigate(`/assets/${asset.symbol.toLowerCase()}`)}
      className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-5 cursor-pointer hover:border-blue-200 dark:hover:border-blue-800 hover:shadow-md transition-all"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold">
            {asset.symbol.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm">{asset.name}</p>
            <p className="text-gray-400 text-xs">{asset.symbol}</p>
          </div>
        </div>
        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
          isPositive ? "text-green-600 bg-green-50 dark:bg-green-900/20" : "text-red-600 bg-red-50 dark:bg-red-900/20"
        }`}>
          {isPositive ? "+" : ""}{asset.change.toFixed(2)}%
        </span>
      </div>

      {/* Mini bar chart */}
      <div className={`h-10 flex items-end gap-0.5 mb-4 ${isPositive ? "text-green-500" : "text-red-500"}`}>
        {[4,6,5,7,6,8,7,9].map((h, i) => (
          <div key={i} className="flex-1 rounded-sm bg-current opacity-40" style={{ height: `${h * 4}px` }} />
        ))}
      </div>

      <p className="text-xl font-bold text-gray-900 dark:text-white">{formatPrice(asset.price)}</p>
      <p className="text-xs text-gray-400 mt-1">Market cap: ${asset.marketCap}</p>
    </div>
  );
};

export default CryptoCard;
