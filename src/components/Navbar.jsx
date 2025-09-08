import React, { useState, useEffect } from 'react';
import { Menu, X, Users } from 'lucide-react';
import DonationForm from './common/DonationForm';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDonationOpen, setIsDonationOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Impact', href: '/impact' },
    { name: 'Get Involved', href: '/get-involved' },
    { name: 'Contact', href: '/contact' },
  ];

  const programLinks = [
    { name: 'Education & Vocational', href: '/education' },
    { name: 'Healthcare & Wellness', href: '/healthcare' },
    { name: 'Child Welfare', href: '/child-welfare' },
    { name: 'Women Empowerment', href: '/women-empowerment' },
    // { name: 'Child Education', href: '/child-education' },
    { name: 'Legal Awareness', href: '/legal-awareness' },
    { name: 'Vocational Training', href: '/vocational-training' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg' : 'bg-white/98 '
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-2 rounded-lg">
              <Users className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className={`text-xl font-bold text-gray-900 ${isScrolled ? 'text-gray-900' : 'text-white'}`}>Naristambh</h1>
              <p className={`text-xs text-gray-600 ${isScrolled ? 'text-gray-600' : 'text-white'}`}>Foundation</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              item.name === 'Programs' ? (
                <div key={item.name} className="relative group">
                  <a
                    href={item.href}
                    className={`${isScrolled ? 'text-gray-700 hover:text-emerald-600' : 'text-white hover:text-emerald-600'} px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200`}
                  >
                    Programs
                  </a>
                  <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-opacity duration-200 absolute left-0 mt-2 w-64 bg-white border rounded-lg shadow-lg z-50">
                    <div className="py-2">
                      {programLinks.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-emerald-600"
                        >
                          {link.name}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <a
                  key={item.name}
                  href={item.href}
                  className={`${isScrolled ? 'text-gray-700 hover:text-emerald-600' : 'text-white hover:text-emerald-600'} px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 relative group ${item.href === window.location.pathname ? 'text-emerald-600' : ''}`}
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-600 transition-all duration-200 group-hover:w-full"></span>
                </a>
              )
            ))}
            <button className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all duration-200 transform hover:scale-105" onClick={() => setIsDonationOpen(true)}>
              Donate Now
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`${isScrolled ? 'text-gray-700 hover:text-emerald-600' : 'text-white hover:text-emerald-600'} p-2`}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden animate-fade-in-down">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
              {navItems.map((item) => (
                item.name === 'Programs' ? (
                  <div key={item.name} className="bg-white rounded-md">
                    <details>
                      <summary className="text-gray-700 hover:text-emerald-600 px-3 py-2 rounded-md text-base font-medium cursor-pointer">Programs</summary>
                      <div className="mt-1 space-y-1">
                        {programLinks.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            className="block px-5 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-emerald-600"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {link.name}
                          </a>
                        ))}
                      </div>
                    </details>
                  </div>
                ) : (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-gray-700 hover:text-emerald-600 block px-3 py-2 rounded-md text-base font-medium transition-colors duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                )
              ))}
              <button className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all duration-200 mt-4" onClick={() => setIsDonationOpen(true)}>
                Donate Now
              </button>
            </div>
          </div>
        )}
      </div>
      <DonationForm
        isOpen={isDonationOpen}
        onClose={() => setIsDonationOpen(false)}
        programTitle="Donation"
      />
    </nav>
  );
};

export default Navbar;