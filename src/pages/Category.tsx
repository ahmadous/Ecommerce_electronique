import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, Filter, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, Product } from '../data';
import { ProductCard } from '../components/ProductCard';

export const CategoryPage = () => {
  const { id } = useParams();
  const [products, setProducts] = useState<Product[]>([]);
  const category = CATEGORIES.find((c) => c.id === id);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data.filter((p: any) => p.categoryId === id)))
      .catch(err => console.error(err));
  }, [id]);

  if (!category) return <div className="text-white text-center py-24">Catégorie non trouvée</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center space-x-2 text-xs text-gray-500 mb-8">
        <Link to="/" className="hover:text-white">Accueil</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-white">{category.name}</span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 space-y-8">
          <div>
            <h3 className="text-white font-bold mb-4 flex items-center">
              <Filter className="w-4 h-4 mr-2" /> Filtres
            </h3>
            <div className="space-y-6">
              <div>
                <h4 className="text-sm text-gray-400 mb-3 uppercase tracking-wider font-semibold">Prix</h4>
                <div className="space-y-2">
                  <label className="flex items-center text-sm text-gray-300 cursor-pointer hover:text-[#0A84FF]">
                    <input type="checkbox" className="mr-2 rounded border-white/10 bg-black text-[#0A84FF]" />
                    0 - 35 000 FCFA
                  </label>
                  <label className="flex items-center text-sm text-gray-300 cursor-pointer hover:text-[#0A84FF]">
                    <input type="checkbox" className="mr-2 rounded border-white/10 bg-black text-[#0A84FF]" />
                    35 000 - 100 000 FCFA
                  </label>
                  <label className="flex items-center text-sm text-gray-300 cursor-pointer hover:text-[#0A84FF]">
                    <input type="checkbox" className="mr-2 rounded border-white/10 bg-black text-[#0A84FF]" />
                    100 000 FCFA+
                  </label>
                </div>
              </div>

              <div>
                <h4 className="text-sm text-gray-400 mb-3 uppercase tracking-wider font-semibold">Marque</h4>
                <div className="space-y-2">
                  {['Logitech', 'Razer', 'Corsair', 'ASUS', 'MSI'].map((brand) => (
                    <label key={brand} className="flex items-center text-sm text-gray-300 cursor-pointer hover:text-[#0A84FF]">
                      <input type="checkbox" className="mr-2 rounded border-white/10 bg-black text-[#0A84FF]" />
                      {brand}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-1">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold text-white">{category.name}</h1>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">{products.length} produits</span>
              <div className="relative">
                <select className="bg-zinc-900 border border-white/10 rounded-lg py-2 px-4 text-sm text-white focus:outline-none focus:border-[#0A84FF] appearance-none pr-10">
                  <option>Trier par : Nouveautés</option>
                  <option>Prix : Croissant</option>
                  <option>Prix : Décroissant</option>
                  <option>Popularité</option>
                </select>
                <SlidersHorizontal className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {products.length === 0 && (
            <div className="text-center py-24">
              <p className="text-gray-500">Aucun produit trouvé dans cette catégorie.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
