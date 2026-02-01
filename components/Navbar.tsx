
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Send } from 'lucide-react';
import Logo from './Logo';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'OUR JOURNAL', path: '/journal' },
    { name: 'INFORMATION', path: '/information' },
    { name: 'BOOKS', path: '/books' },
    { name: 'ARTICLES', path: '/articles' },
    { name: 'ABOUT US', path: '/about' },
    { name: 'CONTACT US', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3">
              <Logo className="h-14 w-auto" />
              <div className="hidden lg:block border-l border-gray-300 h-10 mx-1"></div>
              <div className="hidden lg:flex flex-col text-[10px] text-gray-500 font-bold uppercase tracking-widest">
                <span>International</span>
                <span>Platform</span>
              </div>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-semibold tracking-wide transition-colors duration-200 ${
                  isActive(link.path) ? 'text-red-600 border-b-2 border-red-600 pb-1' : 'text-gray-700 hover:text-red-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/submit"
              className="bg-logo-red text-white px-4 py-2 rounded-md text-sm font-bold flex items-center space-x-2 hover:bg-red-700 transition-colors shadow-lg"
            >
              <Send size={16} />
              <span>SUBMIT</span>
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-red-600 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-3 rounded-lg text-base font-medium ${
                isActive(link.path) ? 'bg-red-50 text-red-600' : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/submit"
            onClick={() => setIsOpen(false)}
            className="block px-4 py-3 bg-logo-red text-white text-center font-bold rounded-lg shadow-md"
          >
            SUBMIT MANUSCRIPT / BOOK
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
