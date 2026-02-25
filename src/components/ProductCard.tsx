import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Eye } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../data';
import { useCart } from '../store';
import { cn, formatPrice } from '../lib/utils';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const addItem = useCart((state) => state.addItem);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-zinc-900/50 border border-white/5 rounded-2xl overflow-hidden hover:border-[#0A84FF]/50 transition-all duration-300"
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        {product.isPromo && (
          <div className="absolute top-4 left-4 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">
            Promo
          </div>
        )}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
          <Link
            to={`/product/${product.id}`}
            className="p-3 bg-white text-black rounded-full hover:bg-[#0A84FF] hover:text-white transition-colors"
          >
            <Eye className="w-5 h-5" />
          </Link>
          <button
            onClick={() => addItem(product)}
            className="p-3 bg-[#0A84FF] text-white rounded-full hover:bg-blue-600 transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center space-x-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={cn(
                "w-3 h-3",
                i < Math.floor(product.rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-600"
              )}
            />
          ))}
          <span className="text-[10px] text-gray-500 ml-1">({product.reviews})</span>
        </div>
        <Link to={`/product/${product.id}`}>
          <h3 className="text-white font-medium text-sm mb-1 group-hover:text-[#0A84FF] transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-baseline space-x-2">
          <span className="text-[#0A84FF] font-bold text-lg">{formatPrice(product.price)}</span>
          {product.oldPrice && (
            <span className="text-gray-500 text-xs line-through">{formatPrice(product.oldPrice)}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};
