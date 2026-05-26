import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Classes from '../components/Classes';
import Schedule from '../components/Schedule';
import Pricing from '../components/Pricing';
import Teachers from '../components/Teachers';
import Shop from '../components/Shop';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="bg-[#FAF8F5] min-h-screen overflow-x-hidden">
      <Header />
      <Hero />
      <About />
      <Classes />
      <Schedule />
      <Pricing />
      <Teachers />
      <Shop />
      <Testimonials />
      <div className="py-20 md:py-28 bg-gradient-to-br from-[#4A6741] to-[#3d5636] text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 rounded-full border border-white/30" />
          <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full border border-white/20" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-white/10" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-light leading-tight"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {`Pr\u00eat \u00e0 commencer votre voyage ?`}
          </h2>
          <p className="mt-4 text-white/70 text-lg max-w-xl mx-auto">
            {`Rejoignez notre communaut\u00e9 et d\u00e9couvrez les bienfaits du yoga. Premier cours d'essai offert.`}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#tarifs"
              className="px-8 py-4 bg-[#C9A96E] text-white rounded-full font-semibold hover:bg-[#b8964d] transition-colors shadow-xl shadow-[#C9A96E]/30"
            >
              {`R\u00e9server mon cours d'essai`}
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-white/10 border border-white/30 text-white rounded-full font-semibold hover:bg-white/20 backdrop-blur-sm transition-all"
            >
              Nous contacter
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default HomePage;
