import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Zap, ShieldCheck, Truck, Headphones } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { CATEGORIES, Product } from '../data';
import { cn } from '../lib/utils';

export const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);

  const featuredProducts = products.filter(p => p.isFeatured);

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/tech-hero/1920/1080?blur=2"
            alt="Hero Background"
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-3 py-1 bg-[#0A84FF]/10 text-[#0A84FF] text-xs font-bold rounded-full mb-6 uppercase tracking-widest">
              Nouveautés 2026
            </span>
            <h1 className="text-6xl md:text-8xl font-bold text-white leading-[0.9] tracking-tighter mb-8">
              IBE – VOTRE EXPERT <br />
              <span className="text-[#0A84FF]">HIGH-TECH</span>
            </h1>
            <p className="text-xl text-gray-400 mb-10 max-w-lg leading-relaxed">
              Découvrez notre sélection exclusive de matériel informatique au meilleur prix. Performance, fiabilité et design pour votre setup.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/category/composants"
                className="px-8 py-4 bg-[#0A84FF] text-white font-bold rounded-xl hover:bg-blue-600 transition-all flex items-center group"
              >
                Voir les produits
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/promotions"
                className="px-8 py-4 bg-white/5 text-white font-bold rounded-xl border border-white/10 hover:bg-white/10 transition-all"
              >
                Promotions
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Truck, title: "Livraison Rapide", desc: "Expédition sous 24/48h" },
            { icon: ShieldCheck, title: "Paiement Sécurisé", desc: "SSL & Protection 3D Secure" },
            { icon: Headphones, title: "Support Expert", desc: "Une équipe à votre écoute" },
            { icon: Zap, title: "Garantie IBE", desc: "2 ans sur tous nos produits" },
          ].map((feature, i) => (
            <div key={i} className="flex items-center space-x-4 p-6 bg-zinc-900/50 rounded-2xl border border-white/5">
              <div className="w-12 h-12 bg-[#0A84FF]/10 rounded-xl flex items-center justify-center">
                <feature.icon className="text-[#0A84FF] w-6 h-6" />
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm">{feature.title}</h3>
                <p className="text-gray-500 text-xs">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Catégories</h2>
            <p className="text-gray-500">Explorez notre univers informatique</p>
          </div>
          <Link to="/categories" className="text-[#0A84FF] text-sm font-semibold hover:underline">
            Tout voir
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {CATEGORIES.slice(0, 8).map((cat, i) => (
            <Link
              key={cat.id}
              to={`/category/${cat.id}`}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <h3 className="text-white font-bold text-lg">{cat.name}</h3>
                <span className="text-xs text-gray-300 group-hover:text-[#0A84FF] transition-colors">Découvrir</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Produits en vedette</h2>
            <p className="text-gray-500">La crème de la technologie sélectionnée pour vous</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-[#0A84FF] p-12 md:p-24">
          <div className="relative z-10 max-w-xl">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              -10% SUR VOTRE PREMIÈRE COMMANDE
            </h2>
            <p className="text-blue-100 text-lg mb-8">
              Inscrivez-vous à notre newsletter et recevez un code promo exclusif par email.
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="votre@email.com"
                className="flex-1 bg-white/20 border border-white/30 rounded-xl py-4 px-6 text-white placeholder:text-blue-200 focus:outline-none focus:bg-white/30 transition-all"
              />
              <button className="px-8 py-4 bg-white text-[#0A84FF] font-bold rounded-xl hover:bg-blue-50 transition-all">
                S'inscrire
              </button>
            </form>
          </div>
          <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
            <img
              src="https://picsum.photos/seed/promo/800/800"
              alt="Promo"
              className="w-full h-full object-cover opacity-20 mix-blend-overlay"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white mb-12 text-center">Ce que disent nos clients</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Thomas R.", text: "Livraison ultra rapide et emballage soigné. Ma nouvelle RTX 4070 Ti tourne à merveille !", rating: 5 },
            { name: "Sarah L.", text: "Le service client est au top. Ils m'ont conseillé le bon routeur WiFi 6 pour ma maison.", rating: 5 },
            { name: "Marc A.", text: "Meilleur rapport qualité/prix pour mon setup gaming. Je recommande vivement IBE.", rating: 4 },
          ].map((review, i) => (
            <div key={i} className="p-8 bg-zinc-900/50 rounded-2xl border border-white/5 space-y-4">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, j) => (
                  <StarIcon key={j} className={cn("w-4 h-4", j < review.rating ? "fill-current" : "text-gray-600")} />
                ))}
              </div>
              <p className="text-gray-400 italic">"{review.text}"</p>
              <p className="text-white font-semibold text-sm">— {review.name}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const StarIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);
