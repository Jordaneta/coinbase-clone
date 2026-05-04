import { useState } from "react";
import { learnArticles } from "../data/cryptoData";
import Card from "../components/common/Card";

// Article color themes
const articleColors = [
  { bg: "from-orange-400 to-amber-500", icon: "₿" },
  { bg: "from-purple-500 to-indigo-600", icon: "⟠" },
  { bg: "from-blue-500 to-cyan-500", icon: "⛓" },
  { bg: "from-green-500 to-emerald-600", icon: "🔗" },
  { bg: "from-pink-500 to-rose-500", icon: "🎨" },
  { bg: "from-gray-600 to-gray-800", icon: "🔐" },
];

const categories = ["All", "Crypto basics", "Bitcoin", "Blockchain", "DeFi", "NFTs", "Security"];

const Learn = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedArticle, setSelectedArticle] = useState(null);

  const filtered =
    selectedCategory === "All"
      ? learnArticles
      : learnArticles.filter((a) => a.category === selectedCategory);

  if (selectedArticle) {
    const colorTheme = articleColors[(selectedArticle.id - 1) % articleColors.length];
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
          <button
            onClick={() => setSelectedArticle(null)}
            className="flex items-center gap-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 mb-8 text-sm transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Learn
          </button>

          <div className={`w-full h-52 rounded-2xl bg-gradient-to-br ${colorTheme.bg} flex items-center justify-center mb-8`}>
            <span className="text-6xl">{colorTheme.icon}</span>
          </div>

          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
            {selectedArticle.category}
          </span>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mt-2 mb-4">
            {selectedArticle.title}
          </h1>
          <div className="flex items-center gap-3 text-sm text-gray-400 mb-8">
            <span>{selectedArticle.readTime}</span>
            <span>·</span>
            <span>Beginner friendly</span>
          </div>

          <div className="prose prose-gray dark:prose-invert max-w-none">
            <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-6">
              {selectedArticle.description}
            </p>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Key concepts
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
              Understanding {selectedArticle.category.toLowerCase()} is fundamental to navigating the world of digital finance. As blockchain technology continues to evolve, the concepts behind {selectedArticle.title.toLowerCase()} are becoming increasingly important for investors, developers, and everyday users alike.
            </p>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Why it matters
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
              The rise of decentralized technology is reshaping how we think about ownership, money, and digital interactions. By understanding these core concepts, you'll be better equipped to make informed decisions in the crypto space.
            </p>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Getting started
            </h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              The best way to learn is by doing. Consider creating a small portfolio, experimenting with a crypto wallet, or participating in decentralized applications to gain hands-on experience with these technologies.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="mb-10 text-center max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Learn about crypto
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            Educational guides and articles to help you understand the world of cryptocurrency and blockchain technology.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((article) => {
            const colorTheme = articleColors[(article.id - 1) % articleColors.length];
            return (
              <Card
                key={article.id}
                hover
                onClick={() => setSelectedArticle(article)}
              >
                {/* Image */}
                <div className={`w-full h-36 rounded-t-2xl bg-gradient-to-br ${colorTheme.bg} flex items-center justify-center`}>
                  <span className="text-4xl">{colorTheme.icon}</span>
                </div>
                {/* Content */}
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                      {article.category}
                    </span>
                    <span className="text-gray-300">·</span>
                    <span className="text-xs text-gray-400">{article.readTime}</span>
                  </div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                    {article.title}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed">
                    {article.description}
                  </p>
                  <div className="mt-4 flex items-center text-sm text-blue-600 dark:text-blue-400 font-medium">
                    Read more
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* FAQ Section */}
        <div className="mt-20">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Frequently asked questions
          </h2>
          <div className="max-w-2xl mx-auto space-y-4">
            {[
              {
                q: "Is crypto a good investment?",
                a: "Cryptocurrency is a high-risk, high-reward asset class. It's important to only invest what you can afford to lose and to diversify your portfolio.",
              },
              {
                q: "How do I buy my first crypto?",
                a: "To buy cryptocurrency, you need to create an account on a crypto exchange, verify your identity, add a payment method, and then place your first order.",
              },
              {
                q: "What is a crypto wallet?",
                a: "A crypto wallet is a software program or physical device that allows you to store, send, and receive cryptocurrency. Wallets store your private keys, not the actual coins.",
              },
            ].map((faq) => (
              <div
                key={faq.q}
                className="border border-gray-100 dark:border-gray-700 rounded-xl p-5"
              >
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{faq.q}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Learn;