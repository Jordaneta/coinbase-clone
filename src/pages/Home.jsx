import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../hooks/useAppContext";
import Button from "../components/common/Button";
import CryptoCard from "../components/crypto/CryptoCard";

const Home = () => {
  const navigate = useNavigate();
  const { cryptoAssets = [], user } = useAppContext();
  const [email, setEmail] = useState("");

  const topAssets = cryptoAssets.slice(0, 6);

  const features = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: "Protected by insurance",
      description: "Coinbase is insured by Lloyd's of London for all digital currency held in online storage.",
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      title: "Secure storage",
      description: "We store the vast majority of digital assets in secure offline storage.",
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
        </svg>
      ),
      title: "Industry best practices",
      description: "Coinbase has never been hacked. We follow industry best practices and are certified compliant.",
    },
  ];

  const stats = [
    { value: "100+", label: "Countries supported" },
    { value: "$309B", label: "Quarterly volume traded" },
    { value: "108M+", label: "Verified users" },
  ];

  return (
    <div className="bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 dark:text-white leading-tight mb-6">
            The most trusted{" "}
            <span className="text-blue-600">cryptocurrency</span>{" "}
            platform
          </h1>
          <p className="text-xl text-gray-500 dark:text-gray-400 mb-10 leading-relaxed">
            Buy and sell cryptocurrency on an open network. Join millions of people worldwide who trust Coinbase to buy, sell, and manage their crypto portfolio.
          </p>

          {user ? (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="xl" onClick={() => navigate("/explore")}>
                Explore Assets
              </Button>
              <Button variant="secondary" size="xl" onClick={() => navigate("/learn")}>
                Learn crypto
              </Button>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-5 py-3.5 border border-gray-200 dark:border-gray-700 rounded-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
              <Button
                size="lg"
                onClick={() => navigate(`/signup${email ? `?email=${encodeURIComponent(email)}` : ""}`)}
              >
                Get started
              </Button>
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto mt-16 pt-10 border-t border-gray-100 dark:border-gray-800">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Crypto Prices Section */}
      <section className="bg-gray-50 dark:bg-gray-800/40 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Today's crypto prices
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">
                Buy, sell, and hold crypto
              </p>
            </div>
            <Button variant="ghost" onClick={() => navigate("/explore")}>
              See all assets →
            </Button>
          </div>
          {topAssets.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {topAssets.map((asset) => (
                <CryptoCard key={asset.symbol} asset={asset} />
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-400 py-8">Loading assets...</p>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Why choose Coinbase?
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              We're committed to making crypto easy and accessible for everyone, with world-class security and compliance.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="text-center p-8 rounded-2xl border border-gray-100 dark:border-gray-700 hover:border-blue-100 dark:hover:border-blue-900 hover:shadow-md transition-all"
              >
                <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-400 mx-auto mb-6">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learn Section */}
      <section className="bg-blue-600 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">
                New to crypto?
              </h2>
              <p className="text-blue-100 max-w-lg">
                Learn the basics of cryptocurrency and blockchain technology. Our educational resources will help you understand the exciting world of digital assets.
              </p>
            </div>
            <div className="flex-shrink-0">
              <Button variant="secondary" size="lg" onClick={() => navigate("/learn")}>
                Start learning →
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!user && (
        <section className="py-20">
          <div className="max-w-2xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Ready to get started?
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-8">
              Create your free account today and start your crypto journey.
            </p>
            <Button size="xl" onClick={() => navigate("/signup")}>
              Create free account
            </Button>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
