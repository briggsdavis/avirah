import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShoppingBag, Menu, X } from 'lucide-react';
import { Page } from '../types';
import { useCart } from '../context/CartContext';

interface HeaderProps {
  setPage: (page: Page) => void;
  currentPage: Page;
  setCategory: (category: string | null) => void;
  setSearchQuery: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ setPage, currentPage, setCategory, setSearchQuery }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState('');
  const [activeSubMenu, setActiveSubMenu] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();

  React.useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== 'undefined') {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 50) {
          setIsScrolled(true);
        } else {
          setIsScrolled(false);
        }

        if (currentScrollY > lastScrollY && currentScrollY > 100) {
          // scrolling down
          setIsVisible(false);
        } else {
          // scrolling up
          setIsVisible(true);
        }
        setLastScrollY(currentScrollY);
      }
    };

    window.addEventListener('scroll', controlNavbar);
    return () => {
      window.removeEventListener('scroll', controlNavbar);
    };
  }, [lastScrollY]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    if (localSearch) {
      setPage('collection');
      setIsSearchOpen(false);
    }
  };

  const menuItems = [
    { name: 'About', id: 'about' as Page },
    { 
      name: 'Collection', 
      id: 'collection' as Page,
      subItems: [
        { name: 'New Arrivals', category: 'New Arrivals' },
        { name: 'Men', category: 'Men' },
        { name: 'Women', category: 'Women' },
        { name: 'Accessories', category: 'Accessories' },
        { name: 'Lookbook', category: 'Lookbook' }
      ]
    },
    { name: 'Contact', id: 'contact' as Page },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      } ${
        isScrolled ? 'bg-white shadow-sm' : 'mix-blend-difference'
      }`}
    >
      <nav className="max-w-[1800px] mx-auto px-6 md:px-12 h-24 flex items-center justify-between">
        {/* Left Nav */}
        <div className="flex items-center space-x-8">
          <button 
            onClick={() => setIsMenuOpen(true)}
            className={`flex items-center space-x-3 group cursor-pointer transition-colors ${isScrolled ? 'text-deep-black' : 'text-white'}`}
          >
            <Menu className="w-5 h-5 font-light" />
            <span className="text-[13px] tracking-widest uppercase font-light hidden md:block">Menu</span>
          </button>
        </div>

        {/* Center Logo */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <motion.button 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            onClick={() => {
              setPage('home');
              setCategory(null);
              setSearchQuery('');
            }} 
            className={`group cursor-pointer transition-colors ${isScrolled ? 'text-deep-black' : 'text-white'}`}
          >
            <h1 className="text-3xl md:text-4xl font-serif tracking-[0.6em] transition-all group-hover:underline underline-offset-4">
              AVIRAH
            </h1>
          </motion.button>
        </div>

        {/* Right Nav */}
        <div className={`flex items-center space-x-8 transition-colors ${isScrolled ? 'text-deep-black' : 'text-white'}`}>
          <button 
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="cursor-pointer hover:opacity-60 transition-opacity"
          >
            <Search className="w-5 h-5 font-light" />
          </button>
          
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative cursor-pointer hover:opacity-60 transition-opacity"
          >
            <ShoppingBag className="w-5 h-5 font-light" />
            {totalItems > 0 && (
              <span className={`absolute -top-2 -right-2 text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-bold ${isScrolled ? 'bg-deep-black text-white' : 'bg-white text-black'}`}>
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            className="absolute top-0 left-0 w-full h-24 bg-white z-50 flex items-center px-6 md:px-12"
          >
            <form onSubmit={handleSearchSubmit} className="w-full flex items-center">
              <Search className="w-5 h-5 text-deep-black mr-4" />
              <input 
                autoFocus
                type="text" 
                placeholder="SEARCH THE COLLECTION" 
                className="w-full bg-transparent text-xl font-serif focus:outline-none text-deep-black"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
              />
              <button 
                type="button"
                onClick={() => setIsSearchOpen(false)}
                className="ml-4"
              >
                <X className="w-6 h-6 text-deep-black" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hamburger Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 120 }}
            className="fixed inset-0 bg-white z-[60] flex flex-col overflow-hidden"
          >
            <div className="h-24 flex items-center justify-between px-6 md:px-12 border-b border-deep-black/5">
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center space-x-3 group cursor-pointer text-deep-black"
              >
                <X className="w-6 h-6 font-light" />
                <span className="text-[13px] tracking-widest uppercase font-light">Close</span>
              </button>
              <h1 className="text-2xl font-serif tracking-[0.6em] text-deep-black">AVIRAH</h1>
              <div className="w-12" /> {/* Spacer */}
            </div>

            <div className="flex-1 flex flex-col md:flex-row">
              {/* Main Menu */}
              <div className="flex-1 flex flex-col justify-center px-6 md:px-24 space-y-8">
                {menuItems.map((item) => (
                  <div
                    key={item.name}
                    onMouseEnter={() => setActiveSubMenu(item.subItems ? item.name : null)}
                    className="relative"
                  >
                    <button
                      onClick={() => {
                        if (item.subItems) {
                          setActiveSubMenu(activeSubMenu === item.name ? null : item.name);
                        } else {
                          setPage(item.id);
                          setIsMenuOpen(false);
                        }
                      }}
                      className="text-3xl md:text-5xl font-serif hover:italic transition-all duration-500 text-deep-black group flex items-center"
                    >
                      {item.name}
                      {item.subItems && <span className="ml-4 text-sm font-sans tracking-widest opacity-0 group-hover:opacity-40 transition-opacity">EXPLORE</span>}
                    </button>
                    {item.subItems && activeSubMenu === item.name && (
                      <div className="md:hidden mt-4 ml-4 space-y-4">
                        {item.subItems.map((sub) => (
                          <button
                            key={sub.name}
                            onClick={() => {
                              setPage('collection');
                              setCategory(sub.category);
                              setIsMenuOpen(false);
                            }}
                            className="block text-xl font-serif text-deep-black/60 hover:text-deep-black transition-colors"
                          >
                            {sub.name}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Sub Menu / Visual Content */}
              <div className="hidden md:flex flex-1 bg-aman-bg items-center justify-center p-12">
                <AnimatePresence mode="wait">
                  {activeSubMenu === 'Collection' ? (
                    <motion.div
                      key="collection-sub"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="w-full max-w-md space-y-8"
                    >
                      <h3 className="text-[11px] tracking-[0.5em] text-taupe uppercase mb-12">Select Category</h3>
                      <ul className="space-y-6">
                        {menuItems.find(m => m.name === 'Collection')?.subItems?.map((sub) => (
                          <li key={sub.name}>
                            <button
                              onClick={() => {
                                setPage('collection');
                                setCategory(sub.category);
                                setIsMenuOpen(false);
                              }}
                              className="text-2xl font-serif hover:italic transition-all text-deep-black"
                            >
                              {sub.name}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="default-visual"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center space-y-8"
                    >
                      <div className="aspect-[3/4] w-64 mx-auto overflow-hidden">
                        <img 
                          src="https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=500" 
                          alt="Menu Visual"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <p className="text-[11px] tracking-[0.4em] text-taupe uppercase">The Mediterranean Edit</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="p-12 border-t border-deep-black/5 flex justify-between items-center">
              <div className="flex space-x-8 text-[10px] tracking-widest text-taupe uppercase">
                <button className="hover:text-deep-black transition-colors">Instagram</button>
                <button className="hover:text-deep-black transition-colors">Pinterest</button>
                <button className="hover:text-deep-black transition-colors">Journal</button>
              </div>
              <p className="text-[10px] tracking-[0.3em] text-taupe">ESTABLISHED 2026</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
