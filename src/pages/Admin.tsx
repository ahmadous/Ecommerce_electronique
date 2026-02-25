import React, { useState, useEffect } from 'react';
import { Users, Package, LayoutDashboard, Trash2, Shield, Plus, Search, X, Upload, Image as ImageIcon, Clock } from 'lucide-react';
import { useAppStore } from '../store';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../data';
import { formatPrice } from '../lib/utils';

export const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState<'users' | 'products' | 'orders'>('users');
  const [users, setUsers] = useState<any[]>([]);
  const [products, setProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [livreurs, setLivreurs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({
    id: '',
    name: '',
    price: 0,
    description: '',
    category_id: CATEGORIES[0].id,
    image: '',
    stock: 0,
    is_featured: false,
    is_promo: false,
    old_price: null as number | null,
    specs: {}
  });

  const user = useAppStore((state) => state.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }
    fetchData();
    if (activeTab === 'orders') {
      fetchLivreurs();
    }
  }, [user, activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      let endpoint = '';
      if (activeTab === 'users') endpoint = '/api/admin/users';
      else if (activeTab === 'products') endpoint = '/api/products';
      else if (activeTab === 'orders') endpoint = '/api/admin/orders';

      const response = await fetch(endpoint);
      const data = await response.json();
      if (activeTab === 'users') setUsers(data);
      else if (activeTab === 'products') setProducts(data);
      else if (activeTab === 'orders') setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchLivreurs = async () => {
    try {
      const response = await fetch('/api/admin/livreurs');
      const data = await response.json();
      setLivreurs(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleRoleChange = async (userId: number, newRole: string) => {
    try {
      const response = await fetch(`/api/admin/users/${userId}/role`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: newRole }),
      });
      if (response.ok) {
        setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const updateOrderStatus = async (orderId: number, status: string, livreurId?: number) => {
    try {
      const response = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, livreurId }),
      });
      if (response.ok) {
        fetchData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) return;
    try {
      const response = await fetch(`/api/admin/products/${productId}`, { method: 'DELETE' });
      if (response.ok) {
        setProducts(products.filter(p => p.id !== productId));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newProduct,
          id: newProduct.id || Math.random().toString(36).substr(2, 9)
        }),
      });
      if (response.ok) {
        setIsModalOpen(false);
        fetchData();
        setNewProduct({
          id: '',
          name: '',
          price: 0,
          description: '',
          category_id: CATEGORIES[0].id,
          image: '',
          stock: 0,
          is_featured: false,
          is_promo: false,
          old_price: null,
          specs: {}
        });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProduct({ ...newProduct, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center space-x-4 mb-12">
        <div className="w-12 h-12 bg-[#0A84FF] rounded-xl flex items-center justify-center">
          <LayoutDashboard className="text-white w-6 h-6" />
        </div>
        <div>
          <h1 className="text-4xl font-bold text-white">Administration</h1>
          <p className="text-gray-500">Gérez votre boutique IBE en toute simplicité</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar */}
        <aside className="w-full lg:w-64 space-y-2">
          <button
            onClick={() => setActiveTab('users')}
            className={`w-full flex items-center space-x-3 p-4 rounded-xl transition-all ${
              activeTab === 'users' ? "bg-[#0A84FF] text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Users className="w-5 h-5" />
            <span className="font-semibold">Utilisateurs</span>
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center space-x-3 p-4 rounded-xl transition-all ${
              activeTab === 'products' ? "bg-[#0A84FF] text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Package className="w-5 h-5" />
            <span className="font-semibold">Produits</span>
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full flex items-center space-x-3 p-4 rounded-xl transition-all ${
              activeTab === 'orders' ? "bg-[#0A84FF] text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            <Clock className="w-5 h-5" />
            <span className="font-semibold">Commandes</span>
          </button>
        </aside>

        {/* Content */}
        <main className="flex-1">
          <div className="bg-zinc-900/50 border border-white/5 rounded-3xl overflow-hidden shadow-xl">
            {loading ? (
              <div className="p-12 text-center text-gray-500">Chargement...</div>
            ) : activeTab === 'users' ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/5">
                      <th className="p-6 text-xs text-gray-500 uppercase font-bold tracking-widest">Utilisateur</th>
                      <th className="p-6 text-xs text-gray-500 uppercase font-bold tracking-widest">Rôle</th>
                      <th className="p-6 text-xs text-gray-500 uppercase font-bold tracking-widest">Date d'inscription</th>
                      <th className="p-6 text-xs text-gray-500 uppercase font-bold tracking-widest text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.id} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                        <td className="p-6">
                          <p className="text-white font-bold">{u.name}</p>
                          <p className="text-gray-500 text-sm">{u.email}</p>
                        </td>
                        <td className="p-6">
                          <span className={`inline-block px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest ${
                            u.role === 'admin' ? "bg-[#0A84FF]/10 text-[#0A84FF]" : "bg-zinc-800 text-gray-500"
                          }`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="p-6 text-sm text-gray-500">
                          {new Date(u.createdAt).toLocaleDateString()}
                        </td>
                        <td className="p-6 text-right">
                          <select
                            value={u.role}
                            onChange={(e) => handleRoleChange(u.id, e.target.value)}
                            className="bg-black border border-white/10 rounded-lg py-1 px-3 text-xs text-white focus:outline-none focus:border-[#0A84FF]"
                          >
                            <option value="client">Client</option>
                            <option value="livreur">Livreur</option>
                            <option value="admin">Admin</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : activeTab === 'orders' ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/5">
                      <th className="p-6 text-xs text-gray-500 uppercase font-bold tracking-widest">Commande</th>
                      <th className="p-6 text-xs text-gray-500 uppercase font-bold tracking-widest">Client</th>
                      <th className="p-6 text-xs text-gray-500 uppercase font-bold tracking-widest">Statut</th>
                      <th className="p-6 text-xs text-gray-500 uppercase font-bold tracking-widest">Livreur</th>
                      <th className="p-6 text-xs text-gray-500 uppercase font-bold tracking-widest text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o) => (
                      <tr key={o.id} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                        <td className="p-6">
                          <p className="text-white font-bold">#IBE-{o.id.toString().padStart(4, '0')}</p>
                          <p className="text-gray-500 text-xs">{new Date(o.created_at).toLocaleDateString()}</p>
                        </td>
                        <td className="p-6">
                          <p className="text-white text-sm">{o.client_name}</p>
                        </td>
                        <td className="p-6">
                          <select
                            value={o.status}
                            onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                            className="bg-black border border-white/10 rounded-lg py-1 px-3 text-xs text-white focus:outline-none focus:border-[#0A84FF]"
                          >
                            <option value="pending">En attente</option>
                            <option value="processing">En préparation</option>
                            <option value="shipped">En livraison</option>
                            <option value="delivered">Livré</option>
                            <option value="cancelled">Annulé</option>
                          </select>
                        </td>
                        <td className="p-6">
                          <select
                            value={o.livreur_id || ''}
                            onChange={(e) => updateOrderStatus(o.id, o.status, parseInt(e.target.value))}
                            className="bg-black border border-white/10 rounded-lg py-1 px-3 text-xs text-white focus:outline-none focus:border-[#0A84FF]"
                          >
                            <option value="">Non assigné</option>
                            {livreurs.map(l => (
                              <option key={l.id} value={l.id}>{l.name}</option>
                            ))}
                          </select>
                        </td>
                        <td className="p-6 text-right text-white font-bold">
                          {formatPrice(o.total_amount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div>
                <div className="p-6 border-b border-white/5 flex justify-between items-center">
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                    <input
                      placeholder="Rechercher un produit..."
                      className="w-full bg-black border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-[#0A84FF]"
                    />
                  </div>
                  <button 
                    onClick={() => setIsModalOpen(true)}
                    className="ml-4 flex items-center space-x-2 px-4 py-2 bg-[#0A84FF] text-white text-sm font-bold rounded-xl hover:bg-blue-600 transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Ajouter</span>
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/5">
                        <th className="p-6 text-xs text-gray-500 uppercase font-bold tracking-widest">Produit</th>
                        <th className="p-6 text-xs text-gray-500 uppercase font-bold tracking-widest">Prix</th>
                        <th className="p-6 text-xs text-gray-500 uppercase font-bold tracking-widest">Stock</th>
                        <th className="p-6 text-xs text-gray-500 uppercase font-bold tracking-widest text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((p) => (
                        <tr key={p.id} className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors">
                          <td className="p-6 flex items-center space-x-4">
                            <img src={p.image} className="w-10 h-10 rounded-lg object-cover" />
                            <div>
                              <p className="text-white font-bold text-sm">{p.name}</p>
                              <p className="text-gray-500 text-xs">{p.categoryId}</p>
                            </div>
                          </td>
                          <td className="p-6 text-sm text-white font-bold">{formatPrice(p.price)}</td>
                          <td className="p-6">
                            <span className={`text-sm ${p.stock < 5 ? "text-red-500" : "text-emerald-500"}`}>
                              {p.stock} en stock
                            </span>
                          </td>
                          <td className="p-6 text-right">
                            <button
                              onClick={() => handleDeleteProduct(p.id)}
                              className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Add Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-white/10 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-8 border-b border-white/5 flex justify-between items-center sticky top-0 bg-zinc-900 z-10">
              <h2 className="text-2xl font-bold text-white">Ajouter un produit</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleAddProduct} className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs text-gray-500 uppercase font-bold tracking-widest">Nom du produit</label>
                  <input 
                    required
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-[#0A84FF] outline-none" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-gray-500 uppercase font-bold tracking-widest">Prix (FCFA)</label>
                  <input 
                    type="number"
                    step="0.01"
                    required
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({...newProduct, price: parseFloat(e.target.value)})}
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-[#0A84FF] outline-none" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-gray-500 uppercase font-bold tracking-widest">Catégorie</label>
                  <select 
                    value={newProduct.category_id}
                    onChange={(e) => setNewProduct({...newProduct, category_id: e.target.value})}
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-[#0A84FF] outline-none"
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-gray-500 uppercase font-bold tracking-widest">Stock</label>
                  <input 
                    type="number"
                    required
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct({...newProduct, stock: parseInt(e.target.value)})}
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-[#0A84FF] outline-none" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs text-gray-500 uppercase font-bold tracking-widest">Description</label>
                <textarea 
                  rows={3}
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                  className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-[#0A84FF] outline-none resize-none" 
                />
              </div>

              <div className="space-y-4">
                <label className="text-xs text-gray-500 uppercase font-bold tracking-widest block">Image du produit</label>
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-1 space-y-4">
                    <div className="relative">
                      <input 
                        placeholder="URL de l'image"
                        value={newProduct.image}
                        onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                        className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-[#0A84FF] outline-none pl-12" 
                      />
                      <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                    </div>
                    <div className="relative">
                      <label className="flex items-center justify-center space-x-2 w-full bg-zinc-800 border border-dashed border-white/20 rounded-xl p-4 text-gray-400 cursor-pointer hover:bg-zinc-700 transition-all">
                        <Upload className="w-5 h-5" />
                        <span>Télécharger une image</span>
                        <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                      </label>
                    </div>
                  </div>
                  <div className="w-full md:w-32 aspect-square bg-black rounded-xl border border-white/10 overflow-hidden flex items-center justify-center">
                    {newProduct.image ? (
                      <img src={newProduct.image} className="w-full h-full object-cover" />
                    ) : (
                      <ImageIcon className="text-gray-800 w-8 h-8" />
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-xs text-gray-500 uppercase font-bold tracking-widest">Caractéristiques techniques</label>
                  <button 
                    type="button"
                    onClick={() => setNewProduct({...newProduct, specs: {...newProduct.specs, '': ''}})}
                    className="text-[#0A84FF] text-xs font-bold hover:underline"
                  >
                    + Ajouter une ligne
                  </button>
                </div>
                <div className="space-y-2">
                  {Object.entries(newProduct.specs).map(([key, value], i) => (
                    <div key={i} className="flex gap-2">
                      <input 
                        placeholder="Clé (ex: Marque)"
                        value={key}
                        onChange={(e) => {
                          const newSpecs = { ...newProduct.specs };
                          const val = newSpecs[key];
                          delete newSpecs[key];
                          newSpecs[e.target.value] = val;
                          setNewProduct({ ...newProduct, specs: newSpecs });
                        }}
                        className="flex-1 bg-black border border-white/10 rounded-lg p-2 text-xs text-white outline-none"
                      />
                      <input 
                        placeholder="Valeur (ex: Logitech)"
                        value={value as string}
                        onChange={(e) => {
                          setNewProduct({ ...newProduct, specs: { ...newProduct.specs, [key]: e.target.value } });
                        }}
                        className="flex-1 bg-black border border-white/10 rounded-lg p-2 text-xs text-white outline-none"
                      />
                      <button 
                        type="button"
                        onClick={() => {
                          const newSpecs = { ...newProduct.specs };
                          delete newSpecs[key];
                          setNewProduct({ ...newProduct, specs: newSpecs });
                        }}
                        className="p-2 text-gray-500 hover:text-red-500"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-6 pt-4">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={newProduct.is_featured}
                    onChange={(e) => setNewProduct({...newProduct, is_featured: e.target.checked})}
                    className="rounded border-white/10 bg-black text-[#0A84FF]" 
                  />
                  <span className="text-sm text-gray-300">Produit en vedette</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={newProduct.is_promo}
                    onChange={(e) => setNewProduct({...newProduct, is_promo: e.target.checked})}
                    className="rounded border-white/10 bg-black text-[#0A84FF]" 
                  />
                  <span className="text-sm text-gray-300">En promotion</span>
                </label>
              </div>

              <div className="pt-8 flex gap-4">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-4 bg-white/5 text-white font-bold rounded-xl border border-white/10 hover:bg-white/10 transition-all"
                >
                  Annuler
                </button>
                <button 
                  type="submit"
                  className="flex-[2] py-4 bg-[#0A84FF] text-white font-bold rounded-xl hover:bg-blue-600 transition-all"
                >
                  Ajouter le produit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
