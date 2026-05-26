import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const products = [
  {
    name: 'Tapis de Yoga Premium',
    price: '49',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&q=80',
    category: 'Essentiel',
  },
  {
    name: 'Bloc en li\u00e8ge',
    price: '18',
    image: 'https://images.unsplash.com/photo-1599447421416-3414500d18a5?w=400&q=80',
    category: 'Accessoire',
  },
  {
    name: 'Sangle de Yoga',
    price: '14',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=80',
    category: 'Accessoire',
  },
  {
    name: 'Coussin de M\u00e9ditation',
    price: '35',
    image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=400&q=80',
    category: 'M\u00e9ditation',
  },
  {
    name: 'Gourde Isotherme',
    price: '22',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80',
    category: 'Accessoire',
  },
  {
    name: 'Serviette Microfibre',
    price: '25',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&q=80',
    category: 'Essentiel',
  },
];

const Shop: React.FC = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="boutique" className="py-20 md:py-32 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#C9A96E] text-sm tracking-[0.2em] uppercase font-semibold">
            Boutique
          </span>
          <h2
            className="mt-3 text-3xl sm:text-4xl md:text-5xl font-light text-[#2D3436]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Notre s\u00e9lection
          </h2>
          <p className="mt-4 text-[#636E72] max-w-xl mx-auto">
            {`Des accessoires de qualit\u00e9 pour enrichir votre pratique au quotidien.`}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500" />
                <span className="absolute top-3 left-3 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs text-[#636E72] font-medium">
                  {product.category}
                </span>
                <motion.button
                  className="absolute bottom-3 right-3 w-10 h-10 bg-[#4A6741] text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 shadow-lg"
                  whileTap={{ scale: 0.9 }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                  </svg>
                </motion.button>
              </div>
              <div className="p-4">
                <h4 className="text-sm font-semibold text-[#2D3436] line-clamp-1">{product.name}</h4>
                <p className="text-[#4A6741] font-bold mt-1">{product.price} &euro;</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-12"
        >
          <motion.button
            className="px-8 py-3.5 border-2 border-[#4A6741] text-[#4A6741] rounded-full font-semibold text-sm hover:bg-[#4A6741] hover:text-white transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir toute la boutique
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Shop;
