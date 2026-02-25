import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Facebook, Twitter, Instagram, Youtube, Mail } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-[#0A84FF] rounded-lg flex items-center justify-center">
                <Cpu className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold text-white tracking-tighter">IBE</span>
            </Link>
            <p className="text-sm leading-relaxed">
              IBE est votre expert en matériel informatique de haute performance. Nous sélectionnons les meilleurs composants pour les passionnés et les professionnels.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-[#0A84FF] transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-[#0A84FF] transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-[#0A84FF] transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-[#0A84FF] transition-colors"><Youtube className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Boutique</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/category/claviers" className="hover:text-white transition-colors">Claviers</Link></li>
              <li><Link to="/category/souris" className="hover:text-white transition-colors">Souris</Link></li>
              <li><Link to="/category/gaming" className="hover:text-white transition-colors">Gaming</Link></li>
              <li><Link to="/category/composants" className="hover:text-white transition-colors">Composants PC</Link></li>
              <li><Link to="/promotions" className="hover:text-white transition-colors text-[#0A84FF]">Promotions</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-6">Support</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link to="/livraison" className="hover:text-white transition-colors">Livraison</Link></li>
              <li><Link to="/cgv" className="hover:text-white transition-colors">CGV</Link></li>
              <li><Link to="/privacy" className="hover:text-white transition-colors">Confidentialité</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-6">Newsletter</h4>
            <p className="text-sm mb-4">Inscrivez-vous pour recevoir nos offres exclusives et nouveautés.</p>
            <form className="relative">
              <input
                type="email"
                placeholder="votre@email.com"
                className="w-full bg-zinc-900 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-[#0A84FF] transition-colors pr-12"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#0A84FF] p-2 rounded-md hover:bg-blue-600 transition-colors">
                <Mail className="w-4 h-4 text-white" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-xs">© 2026 IBE Informatique. Tous droits réservés.</p>
          <div className="flex items-center space-x-6">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-4 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-3 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all" />
          </div>
        </div>
      </div>
    </footer>
  );
};
