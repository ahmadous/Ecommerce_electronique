import React, { useState, useEffect } from 'react';
import { X, Mail, Gift } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const NewsletterPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const hasSeen = localStorage.getItem('newsletter_seen');
      if (!hasSeen) {
        setIsOpen(true);
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const close = () => {
    setIsOpen(false);
    localStorage.setItem('newsletter_seen', 'true');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
          >
            <button
              onClick={close}
              className="absolute top-4 right-4 p-2 text-gray-500 hover:text-white transition-colors z-10"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex flex-col md:flex-row">
              <div className="w-full md:w-1/2 h-48 md:h-auto">
                <img
                  src="https://picsum.photos/seed/gift/400/600"
                  alt="Newsletter Gift"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8 md:w-1/2 flex flex-col justify-center">
                <div className="w-12 h-12 bg-[#0A84FF]/10 rounded-xl flex items-center justify-center mb-6">
                  <Gift className="text-[#0A84FF] w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2 leading-tight">OFFRE DE BIENVENUE</h2>
                <p className="text-gray-400 text-sm mb-6">
                  Inscrivez-vous et profitez de <span className="text-white font-bold">-10%</span> sur votre première commande.
                </p>
                <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); close(); }}>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                    <input
                      type="email"
                      placeholder="Email"
                      className="w-full bg-black border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white text-sm focus:outline-none focus:border-[#0A84FF]"
                      required
                    />
                  </div>
                  <button className="w-full py-3 bg-[#0A84FF] text-white font-bold rounded-xl hover:bg-blue-600 transition-all text-sm">
                    Récupérer mon code
                  </button>
                </form>
                <p className="text-[10px] text-gray-600 mt-4 text-center">
                  En vous inscrivant, vous acceptez notre politique de confidentialité.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
