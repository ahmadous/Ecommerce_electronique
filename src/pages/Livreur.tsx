import React, { useState, useEffect } from 'react';
import { Truck, Package, MapPin, CheckCircle2, Clock, ChevronRight, LayoutDashboard } from 'lucide-react';
import { formatPrice } from '../lib/utils';
import { useAppStore } from '../store';
import { useNavigate } from 'react-router-dom';

export const LivreurPage = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const user = useAppStore(state => state.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'livreur') {
      navigate('/');
      return;
    }
    fetchOrders();
  }, [user]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/livreur/orders');
      const data = await response.json();
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (orderId: number, status: string) => {
    try {
      const response = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, livreurId: user?.id }),
      });
      if (response.ok) {
        fetchOrders();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const confirmDelivery = async (orderId: number) => {
    try {
      const response = await fetch(`/api/orders/${orderId}/confirm`, { method: 'PATCH' });
      if (response.ok) {
        fetchOrders();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center space-x-4 mb-12">
        <div className="w-12 h-12 bg-[#0A84FF] rounded-xl flex items-center justify-center">
          <Truck className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="text-4xl font-bold text-white">Espace Livreur</h1>
          <p className="text-gray-500">Gérez vos livraisons en temps réel</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-24 text-gray-500">Chargement...</div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Stats */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-6">
              <p className="text-gray-500 text-xs uppercase tracking-widest font-bold mb-2">À livrer</p>
              <p className="text-3xl font-bold text-white">{orders.filter(o => o.status === 'processing' || o.status === 'shipped').length}</p>
            </div>
            <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-6">
              <p className="text-gray-500 text-xs uppercase tracking-widest font-bold mb-2">Terminées</p>
              <p className="text-3xl font-bold text-white">{orders.filter(o => o.status === 'delivered').length}</p>
            </div>
            <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-6">
              <p className="text-gray-500 text-xs uppercase tracking-widest font-bold mb-2">Total Gains</p>
              <p className="text-3xl font-bold text-[#0A84FF]">{formatPrice(orders.filter(o => o.status === 'delivered').length * 2500)}</p>
            </div>
          </div>

          {/* Active Deliveries */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold text-white mb-6">Livraisons Actives</h2>
            {orders.filter(o => o.status !== 'delivered' && o.status !== 'cancelled').length === 0 ? (
              <div className="bg-zinc-900/30 border border-dashed border-white/10 rounded-3xl p-12 text-center text-gray-500">
                Aucune livraison active pour le moment.
              </div>
            ) : (
              orders.filter(o => o.status !== 'delivered' && o.status !== 'cancelled').map((order) => (
                <div key={order.id} className="bg-zinc-900/50 border border-white/5 rounded-3xl p-8 hover:border-[#0A84FF]/30 transition-all">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <p className="text-[#0A84FF] font-bold mb-1">Commande #IBE-{order.id.toString().padStart(4, '0')}</p>
                      <div className="flex items-center text-gray-400 text-sm">
                        <Clock className="w-4 h-4 mr-2" />
                        {new Date(order.created_at).toLocaleString()}
                      </div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                      order.status === 'shipped' ? "bg-blue-500/10 text-blue-500" : "bg-yellow-500/10 text-yellow-500"
                    }`}>
                      {order.status === 'shipped' ? 'En route' : 'En attente'}
                    </div>
                  </div>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-gray-500 mt-1" />
                      <div>
                        <p className="text-white font-bold">{order.client_name}</p>
                        <p className="text-gray-500 text-sm">{JSON.parse(order.shipping_address).address}, {JSON.parse(order.shipping_address).city}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4">
                    {order.status === 'processing' && (
                      <button 
                        onClick={() => updateStatus(order.id, 'shipped')}
                        className="px-6 py-3 bg-[#0A84FF] text-white font-bold rounded-xl hover:bg-blue-600 transition-all flex items-center"
                      >
                        <Truck className="w-4 h-4 mr-2" /> Commencer la livraison
                      </button>
                    )}
                    {order.status === 'shipped' && !order.livreur_confirmed && (
                      <button 
                        onClick={() => confirmDelivery(order.id)}
                        className="px-6 py-3 bg-emerald-500 text-white font-bold rounded-xl hover:bg-emerald-600 transition-all flex items-center"
                      >
                        <CheckCircle2 className="w-4 h-4 mr-2" /> Confirmer le dépôt
                      </button>
                    )}
                    {order.livreur_confirmed && !order.client_confirmed && (
                      <div className="px-6 py-3 bg-white/5 text-gray-400 font-bold rounded-xl flex items-center italic">
                        <Clock className="w-4 h-4 mr-2" /> En attente de confirmation client...
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* History / Available */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white mb-6">Historique</h2>
            <div className="bg-zinc-900/50 border border-white/5 rounded-3xl overflow-hidden">
              {orders.filter(o => o.status === 'delivered').length === 0 ? (
                <div className="p-8 text-center text-gray-500 text-sm">Aucun historique.</div>
              ) : (
                orders.filter(o => o.status === 'delivered').map(order => (
                  <div key={order.id} className="p-4 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-white font-bold text-sm">#IBE-{order.id.toString().padStart(4, '0')}</p>
                        <p className="text-gray-500 text-xs">{new Date(order.created_at).toLocaleDateString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-emerald-500 font-bold text-sm">+2 500 FCFA</p>
                        <p className="text-gray-500 text-[10px] uppercase font-bold">Payé</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
