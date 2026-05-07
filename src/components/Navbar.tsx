import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-gray-900/80 backdrop-blur-xl border-b border-white/10' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-5">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link 
            to="/" 
            className="text-2xl font-bold text-white hover:text-purple-400 transition-colors duration-300"
          >
            Ritik Sharma
          </Link>

          {/* Navigation Links */}
          <ul className="hidden md:flex gap-8 items-center list-none">
            <li>
              <Link 
                to="/" 
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-300"
              >
                Home
              </Link>
            </li>
            <li>
              <Link 
                to="/about" 
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-300"
              >
                About
              </Link>
            </li>
            <li>
              <Link 
                to="/projects" 
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-300"
              >
                Projects
              </Link>
            </li>
            <li>
              <Link 
                to="/contact" 
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-300"
              >
                Contact
              </Link>
            </li>
            <li>
              <a 
                href="https://github.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-purple-500/20 text-purple-300 hover:bg-purple-500/30 transition-all duration-300 text-sm font-medium border border-purple-400/30 hover:border-purple-400"
              >
                GitHub
              </a>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;