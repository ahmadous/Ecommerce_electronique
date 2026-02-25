import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, Star, ShoppingCart, ShieldCheck, Truck, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../data';
import { useCart } from '../store';
import { ProductCard } from '../components/ProductCard';
import { cn, formatPrice } from '../lib/utils';

export const ProductPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [similarProducts, setSimilarProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const addItem = useCart((state) => state.addItem);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'reviews'>('desc');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        const found = data.find((p: any) => p.id === id);
        setProduct(found);
        setSelectedImage(found?.image || null);
        setSimilarProducts(data.filter((p: any) => p.categoryId === found?.categoryId && p.id !== id).slice(0, 4));
      })
      .finally(() => setLoading(false));

    fetch(`/api/products/${id}/reviews`)
      .then(res => res.json())
      .then(data => setReviews(data))
      .catch(err => console.error(err));
  }, [id]);

  if (loading) return <div className="text-white text-center py-24">Chargement...</div>;
  if (!product) return <div className="text-white text-center py-24">Produit non trouvé</div>;

  const galleryImages = [
    product.image,
    // Simulate other views if it's a standard URL, otherwise just show the one
    ...(product.image.startsWith('http') ? [`${product.image}?v=1`, `${product.image}?v=2`, `${product.image}?v=3`] : [])
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-xs text-gray-500 mb-12">
        <Link to="/" className="hover:text-white">Accueil</Link>
        <ChevronRight className="w-3 h-3" />
        <Link to={`/category/${product.categoryId}`} className="hover:text-white capitalize">{product.categoryId}</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-white">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-square rounded-3xl overflow-hidden bg-zinc-900 border border-white/5">
            <img
              src={selectedImage || product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-all duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {galleryImages.map((img, i) => (
              <div 
                key={i} 
                onClick={() => setSelectedImage(img)}
                className={cn(
                  "aspect-square rounded-xl overflow-hidden bg-zinc-900 border transition-all cursor-pointer",
                  selectedImage === img ? "border-[#0A84FF] scale-95" : "border-white/5 hover:border-white/20"
                )}
              >
                <img
                  src={img}
                  alt={`${product.name} view ${i}`}
                  className={cn(
                    "w-full h-full object-cover transition-opacity",
                    selectedImage === img ? "opacity-100" : "opacity-40 hover:opacity-100"
                  )}
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-white mb-4">{product.name}</h1>
            <div className="flex items-center space-x-4 mb-6">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={cn("w-4 h-4", i < Math.floor(product.rating) ? "fill-current" : "text-gray-600")} />
                ))}
              </div>
              <span className="text-sm text-gray-500">{product.reviews} avis clients</span>
              <span className="text-gray-700">|</span>
              <div className="flex items-center text-sm">
                {product.stock > 0 ? (
                  <span className="text-emerald-500 flex items-center"><CheckCircle2 className="w-4 h-4 mr-1" /> En stock</span>
                ) : (
                  <span className="text-red-500 flex items-center"><XCircle className="w-4 h-4 mr-1" /> Rupture de stock</span>
                )}
              </div>
            </div>
            <div className="flex items-baseline space-x-4">
              <span className="text-5xl font-bold text-[#0A84FF]">{formatPrice(product.price)}</span>
              {product.oldPrice && (
                <span className="text-2xl text-gray-500 line-through">{formatPrice(product.oldPrice)}</span>
              )}
            </div>
          </div>

          <p className="text-gray-400 text-lg leading-relaxed mb-10">
            {product.description}
          </p>

          <div className="space-y-6 mb-10">
            <button
              onClick={() => addItem(product)}
              disabled={product.stock === 0}
              className="w-full py-5 bg-[#0A84FF] text-white font-bold rounded-2xl hover:bg-blue-600 transition-all flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingCart className="w-6 h-6" />
              <span>Ajouter au panier</span>
            </button>
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: Truck, label: "Livraison 24h" },
                { icon: ShieldCheck, label: "Garantie 2 ans" },
                { icon: RotateCcw, label: "Retour 30j" },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center p-4 bg-zinc-900/50 rounded-xl border border-white/5">
                  <item.icon className="w-5 h-5 text-gray-400 mb-2" />
                  <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-white/10 pt-10">
            <div className="flex space-x-8 mb-8 border-b border-white/10">
              {[
                { id: 'desc', label: 'Description' },
                { id: 'specs', label: 'Caractéristiques' },
                { id: 'reviews', label: 'Avis' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={cn(
                    "pb-4 text-sm font-bold uppercase tracking-widest transition-all relative",
                    activeTab === tab.id ? "text-white" : "text-gray-500 hover:text-gray-300"
                  )}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <motion.div layoutId="tab" className="absolute bottom-0 left-0 w-full h-0.5 bg-[#0A84FF]" />
                  )}
                </button>
              ))}
            </div>

            <div className="min-h-[200px]">
              {activeTab === 'desc' && (
                <div className="text-gray-400 space-y-4">
                  <p>{product.description}</p>
                  <p>Profitez d'une expérience utilisateur inégalée avec ce produit conçu pour durer. Chaque détail a été pensé pour répondre aux exigences des utilisateurs les plus pointus.</p>
                </div>
              )}
              {activeTab === 'specs' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div key={key} className="flex justify-between p-3 bg-zinc-900/30 rounded-lg border border-white/5">
                      <span className="text-gray-500 text-sm">{key}</span>
                      <span className="text-white text-sm font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              )}
              {activeTab === 'reviews' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-white font-bold">Avis récents ({reviews.length})</h3>
                  </div>
                  {reviews.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">Aucun avis pour le moment. Soyez le premier à commander pour en laisser un !</div>
                  ) : (
                    reviews.map((review) => (
                      <div key={review.id} className="p-6 bg-zinc-900/30 rounded-xl border border-white/5">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-[#0A84FF]/10 rounded-full flex items-center justify-center text-[#0A84FF] font-bold">
                              {review.user_name.charAt(0)}
                            </div>
                            <div>
                              <p className="text-white text-sm font-bold">{review.user_name}</p>
                              <p className="text-gray-500 text-xs">{new Date(review.created_at).toLocaleDateString()}</p>
                            </div>
                          </div>
                          <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className={`w-3 h-3 ${i < review.rating ? "fill-current" : "text-gray-600"}`} />
                            ))}
                          </div>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">{review.comment}</p>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Similar Products */}
      {similarProducts.length > 0 && (
        <section>
          <h2 className="text-3xl font-bold text-white mb-12">Produits similaires</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {similarProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
