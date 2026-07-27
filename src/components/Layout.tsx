import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Diamond, Crown, MapPin, Star } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Destinations', path: '/destinations' },
    { name: 'Hotels', path: '/hotels' },
    { name: 'Dining', path: '/dining' },
    { name: 'News', path: '/news' },
    { name: 'About', path: '/about' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4',
        scrolled ? 'bg-navy/95 backdrop-blur-md shadow-xl py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex flex-col items-center group">
          <span className={cn(
            "text-2xl font-serif tracking-[0.2em] font-bold transition-colors",
            scrolled ? "text-gold" : "text-white"
          )}>
            GRAND ESCAPES
          </span>
          <span className={cn(
            "text-[10px] font-display tracking-[0.3em] uppercase transition-colors",
            scrolled ? "text-white/80" : "text-white/60"
          )}>
            Luxury & Adventure
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-sm font-display tracking-widest uppercase transition-colors hover:text-gold",
                location.pathname === link.path ? "text-gold" : (scrolled ? "text-white" : "text-white/90")
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/news"
            className="bg-gold text-navy px-6 py-2 text-xs font-display font-bold tracking-widest uppercase hover:bg-white transition-colors"
          >
            Latest News
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-navy border-t border-white/10 p-6 flex flex-col space-y-4 md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="text-white text-lg font-serif tracking-wide hover:text-gold transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/news"
              onClick={() => setIsOpen(false)}
              className="bg-gold text-navy px-6 py-3 text-center font-display font-bold tracking-widest uppercase"
            >
              Latest News
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-navy text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="inline-block mb-6">
            <span className="text-3xl font-serif tracking-[0.2em] font-bold text-gold">GRAND ESCAPES</span>
            <p className="text-xs font-display tracking-[0.3em] uppercase text-white/60 mt-1">Where luxury meets adventure.</p>
          </Link>
          <p className="text-white/60 max-w-md leading-relaxed mb-8">
            Grand Escapes is the world's leading authority on luxury travel, high-end resorts, and exclusive casino destinations. We curate the finest experiences for the modern globetrotter.
          </p>
          <div className="flex space-x-4">
            {/* Social Icons Placeholder */}
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-gold transition-colors cursor-pointer">
              <Diamond size={18} className="text-gold" />
            </div>
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-gold transition-colors cursor-pointer">
              <Crown size={18} className="text-gold" />
            </div>
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-gold transition-colors cursor-pointer">
              <Star size={18} className="text-gold" />
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-display text-xs tracking-[0.2em] uppercase font-bold text-gold mb-6">Explore</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li><Link to="/destinations" className="hover:text-white transition-colors">Destinations</Link></li>
            <li><Link to="/hotels" className="hover:text-white transition-colors">Resort Reviews</Link></li>
            <li><Link to="/dining" className="hover:text-white transition-colors">Fine Dining</Link></li>
            <li><Link to="/news" className="hover:text-white transition-colors">Casino News</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-xs tracking-[0.2em] uppercase font-bold text-gold mb-6">Partners</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li><a href="https://winbox666.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline font-bold text-gold">winbox</a></li>
            <li><a href="https://winbox666my.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors underline font-bold text-gold">winbox666</a></li>
            <li><Link to="/about" className="hover:text-white transition-colors">Partnership Enquiries</Link></li>
          </ul>
        </div>
      </div>


      <div className="max-w-7xl mx-auto pt-10 border-t border-white/10 flex flex-col md:row justify-between items-center space-y-4 md:space-y-0">
        <p className="text-[10px] font-display tracking-widest uppercase text-white/40">
          © 2024 GRAND ESCAPES. ALL RIGHTS RESERVED.
        </p>
        <div className="flex space-x-6 text-[10px] font-display tracking-widest uppercase text-white/40">
          <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
};
