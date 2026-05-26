import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const plans = [
  {
    name: 'Carte 10 cours',
    price: '120',
    unit: '\u20ac',
    period: '',
    description: 'Parfait pour commencer',
    features: [
      '10 cours au choix',
      'Valable 3 mois',
      'Tous styles de yoga',
      'Tapis fourni',
      'Vestiaire et douche',
    ],
    featured: false,
    color: '#4A6741',
  },
  {
    name: 'Abonnement mensuel',
    price: '89',
    unit: '\u20ac',
    period: '/mois',
    description: 'Le plus populaire',
    features: [
      'Cours illimit\u00e9s',
      'Sans engagement',
      'Tous styles de yoga',
      'Acc\u00e8s espace membre',
      'Tapis et accessoires fournis',
      'R\u00e9servation prioritaire',
    ],
    featured: true,
    color: '#C9A96E',
  },
  {
    name: 'Carte 20 cours',
    price: '200',
    unit: '\u20ac',
    period: '',
    description: 'Le meilleur rapport qualit\u00e9/prix',
    features: [
      '20 cours au choix',
      'Valable 6 mois',
      'Tous styles de yoga',
      'Tapis et accessoires fournis',
      'Vestiaire et douche',
    ],
    featured: false,
    color: '#9B8EC4',
  },
];

const Pricing: React.FC = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="tarifs" className="py-20 md:py-32 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#C9A96E] text-sm tracking-[0.2em] uppercase font-semibold">
            Tarifs
          </span>
          <h2
            className="mt-3 text-3xl sm:text-4xl md:text-5xl font-light text-[#2D3436]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Nos formules
          </h2>
          <p className="mt-4 text-[#636E72] max-w-xl mx-auto">
            {`Des tarifs adapt\u00e9s \u00e0 votre rythme de pratique. Cours d'essai offert !`}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className={`relative rounded-3xl p-8 transition-all duration-500 hover:shadow-2xl flex flex-col ${
                plan.featured
                  ? 'bg-[#2D3436] text-white shadow-2xl scale-100 md:scale-105 z-10'
                  : 'bg-white text-[#2D3436] shadow-lg hover:-translate-y-2'
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1.5 bg-[#C9A96E] text-white text-xs font-bold tracking-wider uppercase rounded-full">
                    Populaire
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                <p className={`text-sm mt-1 ${plan.featured ? 'text-white/60' : 'text-[#636E72]'}`}>
                  {plan.description}
                </p>
              </div>

              <div className="mb-8 flex items-baseline">
                <span
                  className="text-5xl md:text-6xl font-light"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {plan.price}
                </span>
                <span className={`ml-1 text-lg ${plan.featured ? 'text-white/80' : 'text-[#636E72]'}`}>
                  {plan.unit}{plan.period}
                </span>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      className={`mt-0.5 flex-shrink-0 ${plan.featured ? 'text-[#C9A96E]' : 'text-[#4A6741]'}`}
                    >
                      <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className={`text-sm ${plan.featured ? 'text-white/80' : 'text-[#636E72]'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <motion.button
                className={`w-full py-3.5 rounded-full font-semibold text-sm transition-all duration-300 ${
                  plan.featured
                    ? 'bg-[#C9A96E] text-white hover:bg-[#b8964d] shadow-lg shadow-[#C9A96E]/30'
                    : 'bg-[#4A6741] text-white hover:bg-[#3d5636] shadow-lg shadow-[#4A6741]/20'
                }`}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Choisir cette formule
              </motion.button>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1, duration: 0.6 }}
          className="text-center text-sm text-[#636E72] mt-10"
        >
          {`Premier cours d'essai gratuit \u2022 Paiement s\u00e9curis\u00e9 en ligne \u2022 Annulation flexible`}
        </motion.p>
      </div>
    </section>
  );
};

export default Pricing;
