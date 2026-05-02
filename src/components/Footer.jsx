import { Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#064E3B] text-[#F9FAFB] pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Column 1: Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center">
              <span className="text-2xl font-bold tracking-tight text-white">
                CoWork.
              </span>
            </div>
            <p className="text-[#F9FAFB]/70 text-sm md:text-base leading-relaxed max-w-xs">
              Premium coworking spaces designed to inspire creativity, foster
              collaboration, and drive your business forward. Join our global
              community today.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="p-2 rounded-full bg-white/10 hover:bg-[#D97706] transition-colors duration-300 group"
                aria-label="Instagram"
              >
                <svg
                  className="w-5 h-5 text-white group-hover:scale-110 transition-transform"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-white/10 hover:bg-[#D97706] transition-colors duration-300 group"
                aria-label="LinkedIn"
              >
                <svg
                  className="w-5 h-5 text-white group-hover:scale-110 transition-transform"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-white/10 hover:bg-[#D97706] transition-colors duration-300 group"
                aria-label="Twitter"
              >
                <svg
                  className="w-5 h-5 text-white group-hover:scale-110 transition-transform"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.84 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-white uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="#"
                  className="text-[#F9FAFB]/70 hover:text-[#D97706] transition-colors duration-200"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#spaces"
                  className="text-[#F9FAFB]/70 hover:text-[#D97706] transition-colors duration-200"
                >
                  Our Spaces
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="text-[#F9FAFB]/70 hover:text-[#D97706] transition-colors duration-200"
                >
                  Pricing Plans
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[#F9FAFB]/70 hover:text-[#D97706] transition-colors duration-200"
                >
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-white uppercase tracking-wider">
              Services
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="#"
                  className="text-[#F9FAFB]/70 hover:text-[#D97706] transition-colors duration-200"
                >
                  Private Offices
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[#F9FAFB]/70 hover:text-[#D97706] transition-colors duration-200"
                >
                  Dedicated Desks
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[#F9FAFB]/70 hover:text-[#D97706] transition-colors duration-200"
                >
                  Meeting Rooms
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-[#F9FAFB]/70 hover:text-[#D97706] transition-colors duration-200"
                >
                  Virtual Office
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-white uppercase tracking-wider">
              Newsletter
            </h4>
            <p className="text-[#F9FAFB]/70 text-sm">
              Subscribe to get latest updates and news about our spaces.
            </p>
            <form className="relative mt-4">
              <input
                type="email"
                placeholder="Email address"
                className="w-full bg-white/10 border border-white/20 rounded-full py-4 pl-6 pr-14 text-white placeholder-white/40 focus:outline-none focus:border-[#D97706] transition-colors"
              />
              <button
                type="submit"
                className="absolute right-2 top-2 bottom-2 bg-[#D97706] hover:bg-[#D97706]/90 text-white p-2 px-3 rounded-full transition-all active:scale-95"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#F9FAFB]/50">
          <p>© 2026 CoWork Space. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
