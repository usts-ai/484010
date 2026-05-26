import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: '8+', label: "Ann\u00e9es d'exp\u00e9rience" },
  { value: '500+', label: '\u00c9l\u00e8ves accompagn\u00e9s' },
  { value: '25', label: 'Cours par semaine' },
  { value: '5', label: 'Styles de yoga' },
];

const About: React.FC = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="studio" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1588286840104-8957b019727f?w=800&q=80"
                alt="Studio de yoga"
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#4A6741]/20 to-transparent" />
            </div>
            <motion.div
              className="absolute -bottom-6 -right-6 w-40 h-40 bg-[#C9A96E]/10 rounded-full -z-10"
              animate={inView ? { scale: [0, 1.2, 1] } : {}}
              transition={{ delay: 0.5, duration: 0.8 }}
            />
            <motion.div
              className="absolute -top-6 -left-6 w-24 h-24 bg-[#9B8EC4]/10 rounded-full -z-10"
              animate={inView ? { scale: [0, 1.3, 1] } : {}}
              transition={{ delay: 0.7, duration: 0.8 }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-[#C9A96E] text-sm tracking-[0.2em] uppercase font-semibold">
              Notre histoire
            </span>
            <h2
              className="mt-3 text-3xl sm:text-4xl md:text-5xl font-light text-[#2D3436] leading-tight"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {`Un espace de paix au c\u0153ur de Lyon`}
            </h2>
            <div className="mt-6 space-y-4 text-[#636E72] leading-relaxed">
              <p>
                {`S\u00e9r\u00e9nit\u00e9 Yoga est n\u00e9 d'une passion profonde pour le yoga et le bien-\u00eatre. Notre studio, situ\u00e9 dans le quartier vibrant de la Croix-Rousse, offre un refuge apaisant loin de l'agitation urbaine.`}
              </p>
              <p>
                {`Nos professeurs certifi\u00e9s et passionn\u00e9s vous accompagnent dans votre pratique, quel que soit votre niveau. Chaque cours est une invitation \u00e0 explorer votre corps et votre esprit dans un environnement bienveillant.`}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.6 }}
                  className="text-center p-4 rounded-xl bg-[#FAF8F5]"
                >
                  <div
                    className="text-3xl md:text-4xl font-bold text-[#4A6741]"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs text-[#636E72] tracking-wide">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
