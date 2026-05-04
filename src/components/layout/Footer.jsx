import { Link } from "react-router-dom";

const Footer = () => {
  const sections = [
    {
      title: "Products",
      links: [
        { label: "Buy & Sell", to: "/" },
        { label: "Coinbase One", to: "/" },
        { label: "Coinbase Wallet", to: "/" },
        { label: "Coinbase Card", to: "/" },
      ],
    },
    {
      title: "Learn",
      links: [
        { label: "What is crypto?", to: "/learn" },
        { label: "What is Bitcoin?", to: "/learn" },
        { label: "What is DeFi?", to: "/learn" },
        { label: "What are NFTs?", to: "/learn" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", to: "/" },
        { label: "Careers", to: "/" },
        { label: "Blog", to: "/" },
        { label: "Press", to: "/" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Help Center", to: "/" },
        { label: "Contact Us", to: "/" },
        { label: "Status", to: "/" },
        { label: "Legal & Privacy", to: "/" },
      ],
    },
  ];

  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 32 32" className="w-5 h-5 fill-white">
                  <path d="M16 0C7.163 0 0 7.163 0 16s7.163 16 16 16 16-7.163 16-16S24.837 0 16 0zm0 28.8C8.94 28.8 3.2 23.06 3.2 16S8.94 3.2 16 3.2 28.8 8.94 28.8 16 23.06 28.8 16 28.8z"/>
                  <path d="M16 8a8 8 0 100 16A8 8 0 0016 8zm0 12.8a4.8 4.8 0 110-9.6 4.8 4.8 0 010 9.6z"/>
                </svg>
              </div>
              <span className="font-bold text-lg text-white">Coinbase</span>
            </Link>
            <p className="text-sm leading-relaxed">
              The safest, most trusted place to buy and sell cryptocurrency.
            </p>
          </div>

          {/* Links */}
          {sections.map((section) => (
            <div key={section.title}>
              <h4 className="text-white font-semibold text-sm mb-4">{section.title}</h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs">
              © {new Date().getFullYear()} Coinbase Clone (Educational Project). Not affiliated with Coinbase, Inc.
            </p>
            <div className="flex gap-6 text-xs">
              <Link to="/" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/" className="hover:text-white transition-colors">Terms of Service</Link>
              <Link to="/" className="hover:text-white transition-colors">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800 mt-8 pt-6 text-center text-xs text-gray-500">
  <p>⚠️ This is a student demo project built for educational purposes only.</p>
  <p className="mt-1">Do not enter real personal information. Not affiliated with Coinbase Inc.</p>
</div>
    </footer>
  );
};

export default Footer;