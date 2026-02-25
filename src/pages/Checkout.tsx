import React, { useState } from 'react';
import { CreditCard, ShieldCheck, Lock, ChevronRight, CheckCircle2 } from 'lucide-react';
import { useCart } from '../store';
import { Link } from 'react-router-dom';
import { formatPrice } from '../lib/utils';

export const CheckoutPage = () => {
  const { items, total, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);
  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zipCode: ''
  });

  const handlePayment = async () => {
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items,
          totalAmount: total(),
          shippingAddress: shippingInfo
        })
      });

      if (response.ok) {
        setIsSuccess(true);
        clearCart();
      } else {
        alert('Erreur lors de la création de la commande');
      }
    } catch (error) {
      console.error(error);
      alert('Erreur réseau');
    }
  };

  if (isSuccess) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-8">
          <CheckCircle2 className="w-12 h-12 text-emerald-500" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">Commande Confirmée !</h1>
        <p className="text-gray-500 mb-12">Merci pour votre confiance. Vous pouvez suivre votre commande dans votre espace client.</p>
        <Link
          to="/account"
          className="inline-flex items-center px-8 py-4 bg-[#0A84FF] text-white font-bold rounded-xl hover:bg-blue-600 transition-all"
        >
          Voir mes commandes
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-12">
          {/* Steps */}
          <div className="flex items-center space-x-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  step >= s ? "bg-[#0A84FF] text-white" : "bg-zinc-800 text-gray-500"
                }`}>
                  {s}
                </div>
                {s < 3 && <div className={`w-12 h-0.5 mx-2 ${step > s ? "bg-[#0A84FF]" : "bg-zinc-800"}`} />}
              </div>
            ))}
          </div>

          {step === 1 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-300">
              <h2 className="text-3xl font-bold text-white">Livraison</h2>
              <div className="grid grid-cols-2 gap-4">
                <input 
                  placeholder="Prénom" 
                  value={shippingInfo.firstName}
                  onChange={(e) => setShippingInfo({...shippingInfo, firstName: e.target.value})}
                  className="bg-zinc-900 border border-white/10 rounded-xl p-4 text-white focus:border-[#0A84FF] outline-none" 
                />
                <input 
                  placeholder="Nom" 
                  value={shippingInfo.lastName}
                  onChange={(e) => setShippingInfo({...shippingInfo, lastName: e.target.value})}
                  className="bg-zinc-900 border border-white/10 rounded-xl p-4 text-white focus:border-[#0A84FF] outline-none" 
                />
                <input 
                  placeholder="Adresse" 
                  value={shippingInfo.address}
                  onChange={(e) => setShippingInfo({...shippingInfo, address: e.target.value})}
                  className="col-span-2 bg-zinc-900 border border-white/10 rounded-xl p-4 text-white focus:border-[#0A84FF] outline-none" 
                />
                <input 
                  placeholder="Ville" 
                  value={shippingInfo.city}
                  onChange={(e) => setShippingInfo({...shippingInfo, city: e.target.value})}
                  className="bg-zinc-900 border border-white/10 rounded-xl p-4 text-white focus:border-[#0A84FF] outline-none" 
                />
                <input 
                  placeholder="Code Postal" 
                  value={shippingInfo.zipCode}
                  onChange={(e) => setShippingInfo({...shippingInfo, zipCode: e.target.value})}
                  className="bg-zinc-900 border border-white/10 rounded-xl p-4 text-white focus:border-[#0A84FF] outline-none" 
                />
              </div>
              <button onClick={() => setStep(2)} className="w-full py-4 bg-[#0A84FF] text-white font-bold rounded-xl hover:bg-blue-600 transition-all flex items-center justify-center">
                Continuer vers le paiement <ChevronRight className="ml-2 w-5 h-5" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-left-4 duration-300">
              <h2 className="text-3xl font-bold text-white">Paiement</h2>
              <div className="space-y-4">
                <div className="p-6 bg-zinc-900/50 border border-[#0A84FF] rounded-2xl flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <CreditCard className="text-[#0A84FF]" />
                    <span className="text-white font-bold">Carte Bancaire</span>
                  </div>
                  <div className="flex space-x-2">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-4" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-4" />
                  </div>
                </div>
                <div className="p-6 bg-zinc-900/20 border border-white/5 rounded-2xl flex items-center justify-between opacity-50 cursor-not-allowed">
                  <div className="flex items-center space-x-4">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-4" />
                    <span className="text-white font-bold">PayPal</span>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <input placeholder="Numéro de carte" className="w-full bg-zinc-900 border border-white/10 rounded-xl p-4 text-white focus:border-[#0A84FF] outline-none" />
                <div className="grid grid-cols-2 gap-4">
                  <input placeholder="MM/YY" className="bg-zinc-900 border border-white/10 rounded-xl p-4 text-white focus:border-[#0A84FF] outline-none" />
                  <input placeholder="CVC" className="bg-zinc-900 border border-white/10 rounded-xl p-4 text-white focus:border-[#0A84FF] outline-none" />
                </div>
              </div>
              <button
                onClick={handlePayment}
                className="w-full py-4 bg-[#0A84FF] text-white font-bold rounded-xl hover:bg-blue-600 transition-all flex items-center justify-center"
              >
                Payer {formatPrice(total())} <Lock className="ml-2 w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Summary */}
        <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-8 h-fit sticky top-24">
          <h3 className="text-xl font-bold text-white mb-8">Résumé de la commande</h3>
          <div className="space-y-6 mb-8">
            {items.map((item) => (
              <div key={item.id} className="flex items-center space-x-4">
                <div className="relative">
                  <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover" />
                  <span className="absolute -top-2 -right-2 w-6 h-6 bg-[#0A84FF] text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="text-white font-bold text-sm line-clamp-1">{item.name}</p>
                  <p className="text-gray-500 text-xs">{formatPrice(item.price)}</p>
                </div>
                <p className="text-white font-bold text-sm">{formatPrice(item.price * item.quantity)}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4 pt-8 border-t border-white/5">
            <div className="flex justify-between text-gray-500">
              <span>Sous-total</span>
              <span>{formatPrice(total())}</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Livraison</span>
              <span className="text-emerald-500 font-bold uppercase tracking-widest text-xs">Gratuit</span>
            </div>
            <div className="flex justify-between text-white text-xl font-bold pt-4">
              <span>Total</span>
              <span>{formatPrice(total())}</span>
            </div>
          </div>

          <div className="mt-8 p-4 bg-emerald-500/10 rounded-xl flex items-start space-x-3">
            <ShieldCheck className="text-emerald-500 w-5 h-5 flex-shrink-0 mt-0.5" />
            <p className="text-emerald-500/80 text-xs leading-relaxed">
              Votre paiement est sécurisé. Nous utilisons un cryptage SSL de bout en bout pour protéger vos données bancaires.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
