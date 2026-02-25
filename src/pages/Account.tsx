import React, { useState, useEffect } from 'react';
import { User, Package, MapPin, Settings, LogOut, ChevronRight, Clock, CheckCircle2, Truck, Star, FileText, X } from 'lucide-react';
import { formatPrice } from '../lib/utils';
import { useAppStore } from '../store';

export const AccountPage = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);
  const [reviewModal, setReviewModal] = useState<{orderId: number, productId: string} | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const user = useAppStore(state => state.user);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await fetch('/api/orders');
      const data = await response.json();
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchOrderDetails = async (id: number) => {
    try {
      const response = await fetch(`/api/orders/${id}`);
      const data = await response.json();
      setSelectedOrder(data);
      setIsInvoiceOpen(true);
    } catch (err) {
      console.error(err);
    }
  };

  const confirmDelivery = async (id: number) => {
    try {
      const response = await fetch(`/api/orders/${id}/confirm`, { method: 'PATCH' });
      if (response.ok) {
        fetchOrders();
        if (selectedOrder?.id === id) {
          fetchOrderDetails(id);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const submitReview = async () => {
    if (!reviewModal) return;
    try {
      const response = await fetch(`/api/products/${reviewModal.productId}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating, comment, orderId: reviewModal.orderId })
      });
      if (response.ok) {
        setReviewModal(null);
        setRating(5);
        setComment('');
        alert('Merci pour votre avis !');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'processing': return <Settings className="w-4 h-4 text-blue-500" />;
      case 'shipped': return <Truck className="w-4 h-4 text-[#0A84FF]" />;
      case 'delivered': return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
      default: return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pending': return 'En attente';
      case 'processing': return 'En préparation';
      case 'shipped': return 'En cours de livraison';
      case 'delivered': return 'Livré';
      case 'cancelled': return 'Annulé';
      default: return status;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Sidebar */}
        <aside className="w-full md:w-64 space-y-2">
          {[
            { icon: User, label: 'Mon Profil', active: true },
            { icon: Package, label: 'Mes Commandes', active: false },
            { icon: MapPin, label: 'Mes Adresses', active: false },
            { icon: Settings, label: 'Paramètres', active: false },
          ].map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${
                item.active ? "bg-[#0A84FF] text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <div className="flex items-center space-x-3">
                <item.icon className="w-5 h-5" />
                <span className="font-semibold text-sm">{item.label}</span>
              </div>
              <ChevronRight className="w-4 h-4 opacity-50" />
            </button>
          ))}
          <button className="w-full flex items-center space-x-3 p-4 text-red-500 hover:bg-red-500/10 rounded-xl transition-all mt-8">
            <LogOut className="w-5 h-5" />
            <span className="font-semibold text-sm">Déconnexion</span>
          </button>
        </aside>

        {/* Content */}
        <div className="flex-1 space-y-8">
          <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-8">
            <h2 className="text-2xl font-bold text-white mb-8">Historique des commandes</h2>
            
            {loading ? (
              <div className="text-center py-12 text-gray-500">Chargement...</div>
            ) : orders.length === 0 ? (
              <div className="text-center py-12 text-gray-500">Aucune commande pour le moment.</div>
            ) : (
              <div className="space-y-6">
                {orders.map((order) => (
                  <div key={order.id} className="bg-zinc-900 border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-all">
                    <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center">
                          <Package className="text-gray-400 w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-white font-bold">Commande #IBE-{order.id.toString().padStart(4, '0')}</p>
                          <p className="text-gray-500 text-sm">{new Date(order.created_at).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-widest ${
                          order.status === 'delivered' ? "bg-emerald-500/10 text-emerald-500" : "bg-blue-500/10 text-blue-500"
                        }`}>
                          {getStatusIcon(order.status)}
                          <span>{getStatusLabel(order.status)}</span>
                        </div>
                        <button 
                          onClick={() => fetchOrderDetails(order.id)}
                          className="p-2 bg-white/5 text-gray-400 hover:text-white rounded-lg transition-colors"
                          title="Voir la facture"
                        >
                          <FileText className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row justify-between items-end sm:items-center gap-4 pt-6 border-t border-white/5">
                      <div>
                        <p className="text-gray-500 text-xs uppercase tracking-widest font-bold mb-1">Total</p>
                        <p className="text-white font-bold text-xl">{formatPrice(order.total_amount)}</p>
                      </div>
                      <div className="flex space-x-3">
                        {order.status === 'shipped' && !order.client_confirmed && (
                          <button 
                            onClick={() => confirmDelivery(order.id)}
                            className="px-6 py-2 bg-emerald-500 text-white text-sm font-bold rounded-xl hover:bg-emerald-600 transition-all"
                          >
                            Confirmer la réception
                          </button>
                        )}
                        {order.status === 'delivered' && (
                          <button 
                            onClick={() => fetchOrderDetails(order.id)}
                            className="px-6 py-2 bg-white/5 text-white text-sm font-bold rounded-xl hover:bg-white/10 transition-all"
                          >
                            Détails & Avis
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Invoice / Details Modal */}
      {isInvoiceOpen && selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-white/10 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-8 relative">
            <button 
              onClick={() => setIsInvoiceOpen(false)}
              className="absolute top-6 right-6 p-2 text-gray-500 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="mb-12">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-2">FACTURE</h2>
                  <p className="text-gray-500">#IBE-{selectedOrder.id.toString().padStart(4, '0')}</p>
                </div>
                <div className="text-right">
                  <p className="text-white font-bold">IBE Computer Hardware</p>
                  <p className="text-gray-500 text-sm">Abidjan, Côte d'Ivoire</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8 py-8 border-y border-white/5">
                <div>
                  <p className="text-gray-500 text-xs uppercase tracking-widest font-bold mb-2">Facturé à</p>
                  <p className="text-white font-bold">{user?.name}</p>
                  <p className="text-gray-500 text-sm">{user?.email}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs uppercase tracking-widest font-bold mb-2">Date</p>
                  <p className="text-white font-bold">{new Date(selectedOrder.created_at).toLocaleDateString()}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-12">
              <div className="grid grid-cols-4 text-xs text-gray-500 uppercase tracking-widest font-bold pb-2 border-b border-white/5">
                <div className="col-span-2">Produit</div>
                <div className="text-center">Qté</div>
                <div className="text-right">Prix</div>
              </div>
              {selectedOrder.items?.map((item: any) => (
                <div key={item.id} className="grid grid-cols-4 items-center py-2">
                  <div className="col-span-2 flex items-center space-x-3">
                    <img src={item.image} className="w-10 h-10 rounded-lg object-cover" />
                    <span className="text-white font-medium text-sm">{item.name}</span>
                  </div>
                  <div className="text-center text-gray-400">{item.quantity}</div>
                  <div className="text-right text-white font-bold">{formatPrice(item.price)}</div>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-8 border-t border-white/5">
              <div className="text-sm text-gray-500">
                Statut: <span className="text-white font-bold">{getStatusLabel(selectedOrder.status)}</span>
              </div>
              <div className="text-right">
                <p className="text-gray-500 text-xs uppercase tracking-widest font-bold mb-1">Total Payé</p>
                <p className="text-[#0A84FF] font-bold text-3xl">{formatPrice(selectedOrder.total_amount)}</p>
              </div>
            </div>

            {selectedOrder.status === 'delivered' && (
              <div className="mt-12 p-6 bg-white/5 rounded-2xl">
                <h4 className="text-white font-bold mb-4">Laisser un avis</h4>
                <div className="space-y-4">
                  {selectedOrder.items?.map((item: any) => (
                    <button 
                      key={item.product_id}
                      onClick={() => setReviewModal({ orderId: selectedOrder.id, productId: item.product_id })}
                      className="w-full flex items-center justify-between p-3 bg-black/30 rounded-xl hover:bg-black/50 transition-all text-left"
                    >
                      <span className="text-sm text-gray-300">{item.name}</span>
                      <Star className="w-4 h-4 text-yellow-500" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Review Modal */}
      {reviewModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="bg-zinc-900 border border-white/10 rounded-3xl w-full max-w-md p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Votre avis</h3>
            <div className="flex justify-center space-x-2 mb-8">
              {[1, 2, 3, 4, 5].map((s) => (
                <button 
                  key={s} 
                  onClick={() => setRating(s)}
                  className={`p-2 transition-all ${rating >= s ? "text-yellow-500 scale-110" : "text-gray-600"}`}
                >
                  <Star className="w-8 h-8 fill-current" />
                </button>
              ))}
            </div>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Qu'avez-vous pensé de ce produit ?"
              className="w-full h-32 bg-black border border-white/10 rounded-xl p-4 text-white focus:border-[#0A84FF] outline-none mb-6 resize-none"
            />
            <div className="flex space-x-4">
              <button 
                onClick={() => setReviewModal(null)}
                className="flex-1 py-3 bg-white/5 text-white font-bold rounded-xl hover:bg-white/10 transition-all"
              >
                Annuler
              </button>
              <button 
                onClick={submitReview}
                className="flex-1 py-3 bg-[#0A84FF] text-white font-bold rounded-xl hover:bg-blue-600 transition-all"
              >
                Envoyer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
