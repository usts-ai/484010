import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-[#2D3436] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <a
              href="#accueil"
              className="text-2xl font-bold inline-block"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              <span className="text-white">{`S\u00e9r\u00e9nit\u00e9`}</span>
              <span className="text-[#C9A96E] ml-1">Yoga</span>
            </a>
            <p className="mt-4 text-white/60 text-sm leading-relaxed max-w-xs">
              {`Votre studio de yoga au c\u0153ur de Lyon. Un espace de paix d\u00e9di\u00e9 \u00e0 votre bien-\u00eatre et \u00e0 votre \u00e9panouissement personnel.`}
            </p>
            <div className="flex gap-4 mt-6">
              {['Instagram', 'Facebook', 'YouTube'].map((social) => (
                <motion.span
                  key={social}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-[#4A6741] hover:text-white transition-all duration-300 text-xs font-bold cursor-pointer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {social[0]}
                </motion.span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm tracking-wider uppercase mb-4 text-[#C9A96E]">
              Navigation
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Accueil', href: '#accueil' },
                { label: 'Le Studio', href: '#studio' },
                { label: 'Nos Cours', href: '#cours' },
                { label: 'Planning', href: '#planning' },
                { label: 'Tarifs', href: '#tarifs' },
                { label: 'Boutique', href: '#boutique' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-[#C9A96E] transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm tracking-wider uppercase mb-4 text-[#C9A96E]">
              Horaires
            </h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex justify-between">
                <span>Lun - Ven</span>
                <span>07:00 - 21:00</span>
              </li>
              <li className="flex justify-between">
                <span>Samedi</span>
                <span>09:00 - 16:00</span>
              </li>
              <li className="flex justify-between">
                <span>Dimanche</span>
                <span>09:30 - 13:00</span>
              </li>
            </ul>
            <div className="mt-6 p-4 rounded-xl bg-white/5">
              <p className="text-xs text-white/40">
                {`Ferm\u00e9 les jours f\u00e9ri\u00e9s`}
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm tracking-wider uppercase mb-4 text-[#C9A96E]">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mt-0.5 flex-shrink-0 text-[#C9A96E]">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>12 Rue de la Croix-Rousse<br />69001 Lyon</span>
              </li>
              <li className="flex items-center gap-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 text-[#C9A96E]">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
                <span>04 72 00 00 00</span>
              </li>
              <li className="flex items-center gap-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 text-[#C9A96E]">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <span>contact@serenite-yoga.fr</span>
              </li>
            </ul>

            <motion.a
              href="mailto:contact@serenite-yoga.fr"
              className="inline-block mt-6 px-6 py-2.5 bg-[#4A6741] text-white rounded-full text-sm font-semibold hover:bg-[#3d5636] transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Nous contacter
            </motion.a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs">
            {`\u00a9 2024 S\u00e9r\u00e9nit\u00e9 Yoga Lyon. Tous droits r\u00e9serv\u00e9s.`}
          </p>
          <div className="flex gap-6 text-xs text-white/40">
            <span className="hover:text-white/70 transition-colors cursor-pointer">Mentions l\u00e9gales</span>
            <span className="hover:text-white/70 transition-colors cursor-pointer">{`Politique de confidentialit\u00e9`}</span>
            <span className="hover:text-white/70 transition-colors cursor-pointer">CGV</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
