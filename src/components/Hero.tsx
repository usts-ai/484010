import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 600], [0, 200]);
  const contentY = useTransform(scrollY, [0, 600], [0, 80]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  const headingWords = ['Trouvez', 'votre', 'harmonie', 'int\u00e9rieure'];

  return (
    <section id="accueil" className="relative h-screen overflow-hidden">
      <motion.div
        className="absolute inset-0 w-full h-[120%]"
        style={{ y: bgY }}
      >
        <img
          src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=1920&q=80"
          alt="Yoga au coucher de soleil"
          className="w-full h-full object-cover"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/70" />

      <motion.div
        className="absolute top-1/3 right-10 w-40 h-40 md:w-64 md:h-64 rounded-full border border-white/10"
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.15, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/4 left-5 w-20 h-20 md:w-32 md:h-32 rounded-full border border-[#C9A96E]/20"
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      <motion.div
        className="relative z-10 h-full flex flex-col items-center justify-center px-4 text-center"
        style={{ y: contentY, opacity }}
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-[#C9A96E] text-sm md:text-base tracking-[0.3em] uppercase font-medium mb-6"
        >
          Studio de Yoga &mdash; Lyon
        </motion.p>

        <h1
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-white font-light leading-tight"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {headingWords.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block mr-3 md:mr-5"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="mt-6 md:mt-8 text-white/80 text-base md:text-xl max-w-2xl leading-relaxed font-light"
        >
          {`Cours pour tous les niveaux, du d\u00e9butant \u00e0 l'avanc\u00e9. D\u00e9couvrez un espace de paix au c\u0153ur de la ville.`}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="mt-8 md:mt-12 flex flex-col sm:flex-row gap-4"
        >
          <motion.a
            href="#cours"
            className="px-8 py-4 bg-[#4A6741] text-white rounded-full text-base font-semibold hover:bg-[#3d5636] transition-colors shadow-xl shadow-[#4A6741]/30"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            {`D\u00e9couvrir nos cours`}
          </motion.a>
          <motion.a
            href="#tarifs"
            className="px-8 py-4 bg-white/10 text-white border border-white/30 rounded-full text-base font-semibold hover:bg-white/20 backdrop-blur-sm transition-all"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            {`R\u00e9server une s\u00e9ance`}
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="text-white/60 text-xs tracking-widest uppercase mb-2">Scroll</span>
        <svg width="20" height="30" viewBox="0 0 20 30" fill="none" className="text-white/60">
          <rect x="1" y="1" width="18" height="28" rx="9" stroke="currentColor" strokeWidth="1.5" />
          <motion.circle
            cx="10" cy="10" r="2.5" fill="currentColor"
            animate={{ cy: [8, 18, 8] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      </motion.div>
    </section>
  );
};

export default Hero;
