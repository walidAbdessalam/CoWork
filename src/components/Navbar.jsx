import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Spaces', href: '#spaces' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#F9FAFB] shadow-md py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-bold text-[#064E3B] tracking-tight">
              CoWorking
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[#064E3B] font-medium hover:opacity-70 transition-opacity duration-200"
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={() =>
                document
                  .getElementById('pricing')
                  .scrollIntoView({ behavior: 'smooth' })
              }
              className="bg-[#064E3B] text-[#F9FAFB] px-6 py-2 rounded-full font-semibold hover:bg-opacity-90 transition-all duration-200 shadow-sm"
            >
              Join Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-[#064E3B] p-2 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-[#F9FAFB] transition-all duration-300 ease-in-out shadow-xl overflow-hidden ${
          isMobileMenuOpen ? 'max-h-screen border-t border-gray-100' : 'max-h-0'
        }`}
      >
        <div className="px-4 pt-4 pb-8 space-y-4 flex flex-col items-center">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-[#064E3B] text-lg font-medium py-2 hover:opacity-70 transition-opacity w-full text-center"
            >
              {link.name}
            </a>
          ))}
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              document
                .getElementById('pricing')
                .scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full bg-[#064E3B] text-[#F9FAFB] px-6 py-3 rounded-full font-semibold mt-4 hover:bg-opacity-90 transition-all"
          >
            Join Now
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
