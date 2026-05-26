import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Le Studio', href: '#studio' },
  { label: 'Nos Cours', href: '#cours' },
  { label: 'Planning', href: '#planning' },
  { label: 'Tarifs', href: '#tarifs' },
  { label: 'Professeurs', href: '#professeurs' },
  { label: 'Boutique', href: '#boutique' },
  { label: 'Avis', href: '#avis' },
];

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-[0_2px_30px_rgba(0,0,0,0.08)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <a
              href="#accueil"
              className={`text-2xl font-bold transition-colors duration-300`}
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              <span className={scrolled ? 'text-[#4A6741]' : 'text-white'}>
                {`Sérénité`}
              </span>
              <span className={`ml-1 ${scrolled ? 'text-[#C9A96E]' : 'text-[#C9A96E]'}`}>
                Yoga
              </span>
            </a>

            <nav className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`group relative text-sm font-medium tracking-wide transition-colors duration-300 ${
                    scrolled
                      ? 'text-[#2D3436] hover:text-[#4A6741]'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#C9A96E] transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            <motion.a
              href="#tarifs"
              className={`hidden lg:inline-flex px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                scrolled
                  ? 'bg-[#4A6741] text-white hover:bg-[#3d5636] shadow-lg shadow-[#4A6741]/20'
                  : 'bg-white/15 text-white border border-white/30 hover:bg-white/25 backdrop-blur-sm'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {`Réserver un cours`}
            </motion.a>

            <button
              className="lg:hidden relative w-10 h-10 flex flex-col justify-center items-center z-60"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              <span
                className={`block w-6 h-[2px] rounded-full transition-all duration-300 ${
                  menuOpen ? 'bg-[#2D3436] rotate-45 translate-y-[6px]' : scrolled ? 'bg-[#2D3436]' : 'bg-white'
                }`}
              />
              <span
                className={`block w-6 h-[2px] rounded-full mt-[4px] transition-all duration-300 ${
                  menuOpen ? 'opacity-0' : scrolled ? 'bg-[#2D3436]' : 'bg-white'
                }`}
              />
              <span
                className={`block w-6 h-[2px] rounded-full mt-[4px] transition-all duration-300 ${
                  menuOpen ? 'bg-[#2D3436] -rotate-45 -translate-y-[6px]' : scrolled ? 'bg-[#2D3436]' : 'bg-white'
                }`}
              />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: 'circle(0% at calc(100% - 2.5rem) 2.5rem)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 2.5rem) 2.5rem)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 2.5rem) 2.5rem)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-[#FAF8F5] z-40 flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-6">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.06, duration: 0.5 }}
                  className="text-3xl font-light text-[#2D3436] hover:text-[#4A6741] transition-colors"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#tarifs"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7, duration: 0.4 }}
                className="mt-4 px-8 py-3 bg-[#4A6741] text-white rounded-full text-lg font-semibold"
                onClick={() => setMenuOpen(false)}
              >
                {`Réserver un cours`}
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
