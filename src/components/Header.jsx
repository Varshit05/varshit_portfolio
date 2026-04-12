import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/logo.svg';

const RESUME_DRIVE_URL =
  'https://drive.google.com/file/d/1G0yTn3fN4eYHLHCuAPWogrHzLi3nIP8N/view';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Detect active section
      const sections = ['about', 'skills', 'experience', 'projects', 'contact'];
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    document.body.style.overflow = !isOpen ? 'hidden' : 'unset';
  };

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, type: 'spring', damping: 20 }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 flex items-center ${
        scrolled 
          ? 'h-16 bg-navy/70 backdrop-blur-xl border-b border-white/5 shadow-2xl shadow-navy/50' 
          : 'h-20 bg-transparent'
      }`}
    >
      <nav className="w-full px-6 md:px-12 flex justify-between items-center max-w-7xl mx-auto">
        {/* Logo */}
        <motion.a 
          href="#"
          whileHover={{ scale: 1.05 }}
          className="relative group cursor-pointer"
          aria-label="Home"
        >
          <div className="absolute -inset-3 bg-linear-to-r from-accent to-accent-secondary rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-all duration-500"></div>
          <div className="relative flex h-11 w-11 items-center justify-center">
            <img src={logo} alt="" className="h-full w-full object-contain" width={44} height={44} />
          </div>
        </motion.a>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex gap-7 list-none">
            {navLinks.map((link, i) => (
              <motion.li 
                key={link.name}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 + 0.3 }}
              >
                <a 
                  href={link.href} 
                  className={`nav-link font-mono text-[13px] transition-all duration-300 ${
                    activeSection === link.id 
                      ? 'text-accent active' 
                      : 'text-slate-light hover:text-accent'
                  }`}
                >
                  {link.name}
                </a>
              </motion.li>
            ))}
          </ul>
          
          <motion.a 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 }}
            href={RESUME_DRIVE_URL}
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-outline px-5 py-2 text-xs font-mono"
          >
            Resume
          </motion.a>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center">
          <button 
            onClick={toggleMenu}
            className="text-accent focus:outline-none p-2 relative z-60"
            aria-label="Toggle Menu"
          >
            <div className="w-7 h-7 flex flex-col justify-center items-end space-y-1.5">
              <motion.span 
                animate={isOpen ? { rotate: 45, y: 8, width: '100%' } : { rotate: 0, y: 0, width: '100%' }}
                className="block h-0.5 bg-accent rounded-full"
              ></motion.span>
              <motion.span 
                animate={isOpen ? { opacity: 0 } : { opacity: 1, width: '70%' }}
                className="block h-0.5 bg-accent rounded-full"
              ></motion.span>
              <motion.span 
                animate={isOpen ? { rotate: -45, y: -8, width: '100%' } : { rotate: 0, y: 0, width: '50%' }}
                className="block h-0.5 bg-accent rounded-full"
              ></motion.span>
            </div>
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={toggleMenu}
                className="fixed inset-0 bg-navy/80 backdrop-blur-sm z-40 md:hidden"
              />
              <motion.aside
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed top-0 right-0 h-screen w-[75vw] max-w-sm bg-navy-light/95 backdrop-blur-xl shadow-2xl z-50 flex flex-col items-center justify-center md:hidden border-l border-white/5"
              >
                <nav className="flex flex-col items-center gap-10">
                  <ul className="flex flex-col items-center gap-8 list-none">
                    {navLinks.map((link, i) => (
                      <motion.li 
                        key={link.name}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                      >
                        <a 
                          href={link.href} 
                          onClick={toggleMenu}
                          className="flex flex-col items-center gap-1 group"
                        >
                          <span className="text-slate-lightest text-lg font-display font-bold group-hover:text-accent transition-colors tracking-wide">
                            {link.name}
                          </span>
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                  <a 
                    href={RESUME_DRIVE_URL}
                    target="_blank" 
                    rel="noopener noreferrer"
                    onClick={toggleMenu}
                    className="btn-outline px-10 py-4 mt-4"
                  >
                    Resume
                  </a>
                </nav>
              </motion.aside>
            </>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

export default Header;
