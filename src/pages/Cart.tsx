import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ChevronLeft } from 'lucide-react';
import { useCart } from '../store';
import { formatPrice } from '../lib/utils';

export const CartPage = () => {
  const { items, removeItem, updateQuantity, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="w-24 h-24 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-8">
          <ShoppingBag className="w-12 h-12 text-gray-600" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">Votre panier est vide</h1>
        <p className="text-gray-500 mb-12">Il semblerait que vous n'ayez pas encore ajouté de produits.</p>
        <Link
          to="/"
          className="inline-flex items-center px-8 py-4 bg-[#0A84FF] text-white font-bold rounded-xl hover:bg-blue-600 transition-all"
        >
          <ChevronLeft className="mr-2 w-5 h-5" />
          Continuer mes achats
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-white mb-12">Mon Panier</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Items List */}
        <div className="lg:col-span-2 space-y-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row items-center p-6 bg-zinc-900/50 rounded-2xl border border-white/5 gap-6"
            >
              <div className="w-32 h-32 rounded-xl overflow-hidden bg-zinc-800 flex-shrink-0">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <Link to={`/product/${item.id}`} className="text-white font-bold text-lg hover:text-[#0A84FF] transition-colors truncate block">
                  {item.name}
                </Link>
                <p className="text-gray-500 text-sm mb-4 capitalize">{item.category}</p>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center bg-black rounded-lg border border-white/10">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-2 text-gray-400 hover:text-white transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center text-white font-bold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2 text-gray-400 hover:text-white transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-500 hover:text-red-400 p-2 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-white">{formatPrice(item.price * item.quantity)}</p>
                <p className="text-xs text-gray-500">{formatPrice(item.price)} / unité</p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="space-y-6">
          <div className="p-8 bg-zinc-900/50 rounded-2xl border border-white/5 space-y-6">
            <h2 className="text-2xl font-bold text-white">Récapitulatif</h2>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between text-gray-400">
                <span>Sous-total</span>
                <span className="text-white">{formatPrice(total())}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Livraison</span>
                <span className="text-emerald-500">Gratuite</span>
              </div>
              <div className="pt-4 border-t border-white/10 flex justify-between text-xl font-bold text-white">
                <span>Total</span>
                <span className="text-[#0A84FF]">{formatPrice(total())}</span>
              </div>
            </div>
            <Link
              to="/checkout"
              className="w-full py-4 bg-[#0A84FF] text-white font-bold rounded-xl hover:bg-blue-600 transition-all flex items-center justify-center group"
            >
              Passer au paiement
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="p-6 bg-zinc-900/30 rounded-2xl border border-white/5">
            <p className="text-xs text-gray-500 mb-4 uppercase tracking-widest font-bold">Code Promo</p>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Entrez votre code"
                className="flex-1 bg-black border border-white/10 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-[#0A84FF]"
              />
              <button className="px-4 py-2 bg-white/5 text-white text-sm font-bold rounded-lg border border-white/10 hover:bg-white/10">
                Appliquer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
