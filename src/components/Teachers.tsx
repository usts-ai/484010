import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const teachers = [
  {
    name: 'Sophie Laurent',
    specialty: 'Hatha Yoga & M\u00e9ditation',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&q=80',
    bio: `Certifi\u00e9e Yoga Alliance 500h, Sophie enseigne depuis 10 ans avec une approche douce et bienveillante.`,
    experience: '10 ans',
  },
  {
    name: 'Marc Dubois',
    specialty: 'Ashtanga & Vinyasa',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80',
    bio: `Form\u00e9 en Inde, Marc apporte dynamisme et rigueur dans ses cours. Sa passion est contagieuse.`,
    experience: '8 ans',
  },
  {
    name: 'Amandine Petit',
    specialty: 'Yin Yoga & Yoga Pr\u00e9natal',
    image: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400&q=80',
    bio: `Sp\u00e9cialiste du yin et du yoga pr\u00e9natal, Amandine guide chacun vers un rel\u00e2chement profond.`,
    experience: '6 ans',
  },
];

const Teachers: React.FC = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="professeurs" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#C9A96E] text-sm tracking-[0.2em] uppercase font-semibold">
            {`L'\u00e9quipe`}
          </span>
          <h2
            className="mt-3 text-3xl sm:text-4xl md:text-5xl font-light text-[#2D3436]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Nos professeurs
          </h2>
          <p className="mt-4 text-[#636E72] max-w-xl mx-auto">
            {`Des enseignants passionn\u00e9s et certifi\u00e9s pour vous accompagner dans votre pratique.`}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {teachers.map((teacher, i) => (
            <motion.div
              key={teacher.name}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="group relative"
            >
              <div className="relative rounded-2xl overflow-hidden mb-6 h-[400px]">
                <img
                  src={teacher.image}
                  alt={teacher.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-white/90 text-sm leading-relaxed">
                    {teacher.bio}
                  </p>
                </div>
              </div>

              <div className="text-center">
                <h3
                  className="text-2xl font-semibold text-[#2D3436]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {teacher.name}
                </h3>
                <p className="text-[#C9A96E] text-sm font-medium mt-1">{teacher.specialty}</p>
                <p className="text-[#636E72] text-xs mt-2">{teacher.experience} {`d'exp\u00e9rience`}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Teachers;
