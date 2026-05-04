import { useNavigate } from "react-router-dom";
import { useAppContext } from "../../hooks/useAppContext";

const CryptoRow = ({ asset, rank }) => {
  const navigate = useNavigate();
  const { watchlist, toggleWatchlist } = useAppContext();
  const isPositive = asset.change >= 0;
  const isWatched = watchlist.includes(asset.symbol);

  const formatPrice = (price) => {
    if (price >= 1000) return `$${price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    if (price >= 1) return `$${price.toFixed(2)}`;
    return `$${price.toFixed(4)}`;
  };

  return (
    <tr
      className="border-b border-gray-50 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/20 cursor-pointer transition-colors"
      onClick={() => navigate(`/assets/${asset.symbol.toLowerCase()}`)}
    >
      <td className="py-4 px-4 text-sm text-gray-400">{rank}</td>
      <td className="py-4 px-2">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            {asset.symbol.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-sm">{asset.name}</p>
            <p className="text-gray-400 text-xs">{asset.symbol}</p>
          </div>
        </div>
      </td>
      <td className="py-4 px-4 text-right font-semibold text-gray-900 dark:text-white text-sm">
        {formatPrice(asset.price)}
      </td>
      <td className={`py-4 px-4 text-right text-sm font-medium hidden sm:table-cell ${isPositive ? "text-green-500" : "text-red-500"}`}>
        {isPositive ? "+" : ""}{asset.change.toFixed(2)}%
      </td>
      <td className="py-4 px-4 text-right text-sm text-gray-500 dark:text-gray-400 hidden md:table-cell">
        ${asset.marketCap}
      </td>
      <td className="py-4 px-4 hidden lg:table-cell">
        <div className={`h-8 w-20 mx-auto flex items-end justify-center gap-0.5 ${isPositive ? "text-green-500" : "text-red-500"}`}>
          {[3,5,4,6,5,7,6,8].map((h, i) => (
            <div key={i} className="w-1.5 rounded-sm bg-current opacity-60" style={{ height: `${h * 4}px` }} />
          ))}
        </div>
      </td>
      <td className="py-4 px-4">
        <button
          onClick={(e) => { e.stopPropagation(); toggleWatchlist(asset.symbol); }}
          className={`text-lg transition-colors ${isWatched ? "text-yellow-400" : "text-gray-200 hover:text-gray-400"}`}
        >
          ★
        </button>
      </td>
    </tr>
  );
};

export default CryptoRow;
