import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const classes = [
  {
    name: 'Hatha Yoga',
    description: 'Postures tenues, respiration consciente. Id\u00e9al pour les d\u00e9butants.',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80',
    level: 'Tous niveaux',
    duration: '75 min',
    color: '#4A6741',
  },
  {
    name: 'Vinyasa Flow',
    description: 'Encha\u00eenements dynamiques synchronis\u00e9s avec la respiration.',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80',
    level: 'Interm\u00e9diaire',
    duration: '60 min',
    color: '#C9A96E',
  },
  {
    name: 'Yin Yoga',
    description: 'Postures passives maintenues longtemps pour un rel\u00e2chement profond.',
    image: 'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=600&q=80',
    level: 'Tous niveaux',
    duration: '90 min',
    color: '#9B8EC4',
  },
  {
    name: 'Ashtanga',
    description: 'Pratique rigoureuse et structur\u00e9e pour les yogis exp\u00e9riment\u00e9s.',
    image: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?w=600&q=80',
    level: 'Avanc\u00e9',
    duration: '90 min',
    color: '#E07A5F',
  },
];

const Classes: React.FC = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="cours" className="py-20 md:py-32 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#C9A96E] text-sm tracking-[0.2em] uppercase font-semibold">
            Nos pratiques
          </span>
          <h2
            className="mt-3 text-3xl sm:text-4xl md:text-5xl font-light text-[#2D3436]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {`Explorez nos diff\u00e9rents styles`}
          </h2>
          <p className="mt-4 text-[#636E72] max-w-2xl mx-auto">
            {`Chaque style de yoga offre une exp\u00e9rience unique. Trouvez celui qui vous correspond.`}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {classes.map((cls, i) => (
            <motion.div
              key={cls.name}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer h-[380px] sm:h-[420px]"
            >
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                <img
                  src={cls.image}
                  alt={cls.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-all duration-500 group-hover:from-black/90" />

              <div className="absolute top-4 right-4">
                <span
                  className="px-3 py-1 rounded-full text-white text-xs font-medium"
                  style={{ backgroundColor: cls.color }}
                >
                  {cls.level}
                </span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3
                  className="text-2xl font-semibold mb-1"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {cls.name}
                </h3>
                <p className="text-white/70 text-sm mb-3 transition-all duration-500 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0">
                  {cls.description}
                </p>
                <div className="flex items-center gap-3 text-xs text-white/60">
                  <span className="flex items-center gap-1">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12,6 12,12 16,14" />
                    </svg>
                    {cls.duration}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Classes;
