import React from 'react';
import { Star, ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { cn } from '../utils/cn';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onViewDetails }) => {
  const sortedPrices = [...product.prices].sort((a, b) => a.price - b.price);
  const bestPrice = sortedPrices[0];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow flex flex-col group">
      <div className="relative pt-[75%] bg-gray-50 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3">
          <span className="px-2 py-1 bg-white/90 backdrop-blur rounded text-[10px] font-bold text-gray-500 uppercase tracking-wider shadow-sm">
            {product.category}
          </span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 h-12 leading-tight">
          {product.name}
        </h3>

        <div className="flex items-center gap-1 mb-4">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-medium text-gray-700">{bestPrice.rating}</span>
          <span className="text-xs text-gray-400">({bestPrice.reviewsCount} отзывов)</span>
        </div>

        <div className="mt-auto space-y-3">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs text-gray-500 mb-0.5">Лучшая цена на {bestPrice.marketplace}</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-gray-900">
                  {bestPrice.price.toLocaleString('ru-RU')} ₽
                </span>
                {bestPrice.oldPrice && (
                  <span className="text-sm text-gray-400 line-through">
                    {bestPrice.oldPrice.toLocaleString('ru-RU')} ₽
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {product.prices.slice(0, 4).map((p, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2 rounded-lg bg-gray-50 text-[11px] font-medium"
              >
                <span className="text-gray-600 truncate mr-1">{p.marketplace}</span>
                <span className={cn(
                  "font-bold",
                  p.price === bestPrice.price ? "text-green-600" : "text-gray-900"
                )}>
                  {Math.floor(p.price / 1000)}k
                </span>
              </div>
            ))}
          </div>

          <button
            onClick={() => onViewDetails(product)}
            className="w-full py-3 bg-gray-900 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors"
          >
            Сравнить все цены
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
