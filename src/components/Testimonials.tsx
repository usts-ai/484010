import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const testimonials = [
  {
    name: 'Claire M.',
    text: `J'ai d\u00e9couvert le Hatha Yoga ici et cela a transform\u00e9 mon quotidien. Les professeurs sont incroyablement bienveillants et le studio est un vrai cocon.`,
    rating: 5,
    initials: 'CM',
    color: '#4A6741',
    since: 'Membre depuis 2 ans',
  },
  {
    name: 'Thomas R.',
    text: `Apr\u00e8s des ann\u00e9es de sport intense, le yoga m'a permis de retrouver un \u00e9quilibre. Les cours de Vinyasa avec Marc sont dynamiques et stimulants.`,
    rating: 5,
    initials: 'TR',
    color: '#C9A96E',
    since: 'Membre depuis 1 an',
  },
  {
    name: 'L\u00e9a D.',
    text: `Le Yin Yoga avec Amandine est une v\u00e9ritable bulle de d\u00e9compression. Je recommande ce studio \u00e0 toutes les personnes cherchant \u00e0 ralentir.`,
    rating: 5,
    initials: 'LD',
    color: '#9B8EC4',
    since: 'Membre depuis 6 mois',
  },
];

const StarRating: React.FC<{ count: number }> = ({ count }) => (
  <div className="flex gap-1">
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#C9A96E">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ))}
  </div>
);

const Testimonials: React.FC = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="avis" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#C9A96E] text-sm tracking-[0.2em] uppercase font-semibold">
            T\u00e9moignages
          </span>
          <h2
            className="mt-3 text-3xl sm:text-4xl md:text-5xl font-light text-[#2D3436]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {`Ce que disent nos \u00e9l\u00e8ves`}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#FAF8F5] rounded-2xl p-8 relative hover:shadow-xl transition-all duration-500 hover:-translate-y-2"
            >
              <svg
                className="absolute top-6 right-6 text-[#C9A96E]/15"
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>

              <StarRating count={t.rating} />

              <p className="mt-4 text-[#636E72] leading-relaxed text-sm">
                {t.text}
              </p>

              <div className="mt-6 flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
                  style={{ backgroundColor: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#2D3436]">{t.name}</p>
                  <p className="text-xs text-[#636E72]">{t.since}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
