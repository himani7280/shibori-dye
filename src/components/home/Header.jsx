import React, { useState, useEffect } from 'react';
import PopupForm from '../../components/home/PopupForm';
import logo from '../../assets/bs logo.png'

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activePath, setActivePath] = useState('/');
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 0
  );
  const [isScrolled, setIsScrolled] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [hoveredPath, setHoveredPath] = useState(null);

  // Navigation
  const navigate = (path) => {
    setActivePath(path);
    setIsMobileMenuOpen(false);
    window.location.hash = path;
  };

  // Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Resize
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);

      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Hash Change
  useEffect(() => {
    const handleHashChange = () => {
      const path = window.location.hash.slice(1) || '/';
      setActivePath(path);
    };

    window.addEventListener('hashchange', handleHashChange);

    if (!window.location.hash) {
      window.location.hash = '/';
    }

    return () =>
      window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Mobile Menu Scroll Lock Only
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '#about' },
    { name: 'Service', path: '#service' },
    { name: 'Gallery', path: '#gallery' },
    { name: 'Contact', path: '#contact' },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleGetStarted = () => {
    setIsPopupOpen(true);
  };

  return (
    <>
      {/* HEADER */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white shadow-lg'
            : 'bg-white/95 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-16 lg:h-[72px]">
            {/* LOGO */}
            <div
              onClick={() => navigate('/')}
              className="flex-shrink-0 cursor-pointer"
            >
              <img 
                src={logo} 
                alt="logo" 
                className="h-10 sm:h-12 lg:h-14 xl:h-16 w-auto object-contain"
              />
            </div>

            {/* DESKTOP NAV */}
            <nav className="hidden md:flex items-center space-x-4 lg:space-x-8 xl:space-x-9">
              {navItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  onMouseEnter={() => setHoveredPath(item.path)}
                  onMouseLeave={() => setHoveredPath(null)}
                  className={`relative font-['futura-pt',system-ui] text-xs lg:text-sm xl:text-base tracking-wider uppercase transition-all duration-200 pb-1 ${
                    activePath === item.path
                      ? 'text-[#14264c]'
                      : 'text-[#14264c]/70 hover:text-[#14264c]'
                  }`}
                >
                  {item.name}
                  {/* Active Underline */}
                  {(activePath === item.path || hoveredPath === item.path) && (
                    <span 
                      className={`absolute bottom-0 left-0 w-full h-0.5 bg-[#a9804f] rounded-full transition-all duration-300 ${
                        activePath === item.path ? 'scale-x-100' : 'scale-x-0 hover:scale-x-100'
                      }`}
                      style={{
                        transform: activePath === item.path ? 'scaleX(1)' : hoveredPath === item.path ? 'scaleX(1)' : 'scaleX(0)',
                        transformOrigin: 'left'
                      }}
                    />
                  )}
                </button>
              ))}

              <button
                onClick={handleGetStarted}
                className="ml-2 lg:ml-3 text-xs lg:text-sm font-bold uppercase tracking-wide px-4 lg:px-5 py-2 lg:py-2.5 rounded-full shadow-md transition-all duration-200 transform hover:scale-105 active:scale-95 whitespace-nowrap bg-[#14264c] text-[#a9804f] hover:bg-[#14264c]/90"
              >
                Get Estimate
              </button>
            </nav>

            {/* MOBILE MENU BUTTON */}
            <div className="md:hidden">
              <button
                onClick={toggleMobileMenu}
                className="relative w-7 h-7 flex flex-col justify-between items-end focus:outline-none z-50"
                aria-label="Open menu"
              >
                <span
                  className={`block h-0.5 bg-[#14264c] rounded-full transition-all duration-300 ${
                    isMobileMenuOpen
                      ? 'w-7 rotate-45 translate-y-2.5'
                      : 'w-7'
                  }`}
                />
                <span
                  className={`block h-0.5 bg-[#14264c] rounded-full transition-all duration-300 ${
                    isMobileMenuOpen ? 'w-0 opacity-0' : 'w-5'
                  }`}
                />
                <span
                  className={`block h-0.5 bg-[#14264c] rounded-full transition-all duration-300 ${
                    isMobileMenuOpen
                      ? 'w-7 -rotate-45 -translate-y-2.5'
                      : 'w-7'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* MOBILE MENU */}
          {isMobileMenuOpen && windowWidth < 768 && (
            <>
              {/* Overlay */}
              <div
                className="fixed inset-0 bg-black/50 z-40 top-16"
                onClick={() => setIsMobileMenuOpen(false)}
              />

              {/* Menu Panel */}
              <div className="fixed left-0 right-0 top-16 bg-[#14264c] z-50 shadow-xl overflow-y-auto rounded-b-2xl">
                <div className="flex flex-col px-4 sm:px-6 py-4 sm:py-6 space-y-2">
                  {navItems.map((item) => (
                    <button
                      key={item.path}
                      onClick={() => navigate(item.path)}
                      className={`text-left text-sm sm:text-base tracking-wider uppercase py-3 sm:py-4 px-3 sm:px-4 rounded-lg transition ${
                        activePath === item.path
                          ? 'bg-[#a9804f]/20 text-[#a9804f] font-semibold border-l-4 border-[#a9804f]'
                          : 'text-white/85 hover:text-[#a9804f] hover:bg-white/10'
                      }`}
                    >
                      {item.name}
                    </button>
                  ))}

                  <button
                    onClick={handleGetStarted}
                    className="mt-4 w-full bg-[#a9804f] text-[#14264c] font-bold uppercase tracking-wide py-3 sm:py-4 rounded-full shadow-md transition hover:bg-[#a9804f]/90 text-sm sm:text-base"
                  >
                    Explore Collection
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </header>

      {/* POPUP */}
      <PopupForm
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
      />
    </>
  );
};

export default Navbar;