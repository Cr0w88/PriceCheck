import React from 'react';
import { X, ExternalLink, Star, Truck, ShieldCheck } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailsProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({ product, onClose }) => {
  if (!product) return null;

  const sortedPrices = [...product.prices].sort((a, b) => a.price - b.price);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-gray-100 hover:bg-gray-200 rounded-full z-10"
        >
          <X className="w-6 h-6 text-gray-600" />
        </button>

        <div className="flex flex-col md:flex-row h-full overflow-y-auto">
          <div className="md:w-2/5 p-8 bg-gray-50 flex items-center justify-center">
            <img
              src={product.image}
              alt={product.name}
              className="max-w-full h-auto object-contain mix-blend-multiply"
            />
          </div>

          <div className="md:w-3/5 p-8 flex flex-col">
            <div className="mb-6">
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
                {product.category}
              </span>
              <h2 className="text-2xl font-bold text-gray-900 mt-1">{product.name}</h2>
              <p className="text-gray-500 mt-4 text-sm leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-gray-900">Предложения</h3>
              <div className="space-y-3">
                {sortedPrices.map((offer, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center justify-between p-4 rounded-2xl border ${
                      idx === 0 ? 'border-green-500 bg-green-50/30' : 'border-gray-100'
                    }`}
                  >
                    <div>
                      <p className="font-bold text-gray-900">
                        {offer.marketplace} — {offer.price.toLocaleString('ru-RU')} ₽
                      </p>
                      <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                        <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                        {offer.rating} • {offer.deliveryDate}
                      </div>
                    </div>
                    <a
                      href={offer.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm flex items-center gap-2 hover:bg-blue-700 transition-colors"
                    >
                      В магазин
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-100 flex gap-6">
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <ShieldCheck className="w-4 h-4 text-green-600" />
                Гарантия
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <Truck className="w-4 h-4 text-blue-600" />
                Доставка
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
