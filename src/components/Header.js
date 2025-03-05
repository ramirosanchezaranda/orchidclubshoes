import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Navigation header with dark theme and grid design
export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  // Track scroll position for header styling changes
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  // Menu items
  const menuItems = [
    { name: 'Inicio', href: '#' },
    { name: 'Servicios', href: '#services' },
    { name: 'Colección', href: '#collection' },
    { name: 'Noticias', href: '#news' }
  ];

  // Subtle menu animation
  const menuVariants = {
    closed: { 
      opacity: 0, 
      height: 0,
      transition: {
        duration: 0.3,
        ease: [0.04, 0.62, 0.23, 0.98]
      }
    },
    open: { 
      opacity: 1, 
      height: 'auto',
      transition: { 
        duration: 0.4,
        ease: [0.04, 0.62, 0.23, 0.98]
      }
    }
  };

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-neutral-bg-secondary/90 shadow-md backdrop-blur-sm' 
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-[85%] mx-auto flex justify-between items-center py-4">
        {/* Logo */}
        <motion.div 
          className="font-sans-primary text-2xl font-bold uppercase tracking-tighter"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <a href="#" className="flex items-center">
            <span className="text-accent-orange">O</span>
            <span>rchid</span>
          </a>
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-1">
          <motion.div 
            className="flex space-x-1"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, staggerChildren: 0.1, delayChildren: 0.2 }}
          >
            {menuItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                className="px-4 py-2 text-sm uppercase font-medium transition-colors hover:text-accent-orange"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.4, 
                  delay: index * 0.1
                }}
              >
                {item.name}
              </motion.a>
            ))}
          </motion.div>
          
          {/* CTA Button */}
          <motion.a
            href="#collection"
            className="ml-4 px-5 py-2 rounded-inv-sm text-sm font-medium transition-all bg-accent-orange text-neutral-bg hover:bg-accent-orange/90"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            Unirse
          </motion.a>
        </div>

        {/* Mobile Menu Toggle */}
        <motion.div 
          className="md:hidden"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 rounded-lg focus:outline-none transition-colors hover:bg-neutral-bg-tertiary"
            aria-label="Toggle menu"
          >
            <svg 
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className="text-neutral-text"
            >
              {isMenuOpen ? (
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              ) : (
                <path d="M4 8H20M4 16H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              )}
            </svg>
          </button>
        </motion.div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="md:hidden bg-neutral-bg-secondary shadow-lg"
          >
            <div className="flex flex-col py-4">
              {menuItems.map((item) => (
                <a 
                  key={item.name}
                  href={item.href}
                  className="py-3 px-6 hover:bg-neutral-bg-tertiary text-neutral-text uppercase text-sm transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <a 
                href="#collection"
                className="mx-6 mt-4 py-3 text-center rounded-inv-sm bg-accent-orange text-neutral-bg font-medium uppercase transition-colors hover:bg-accent-orange/90"
                onClick={() => setIsMenuOpen(false)}
              >
                Join Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
