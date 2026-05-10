import React, { useState } from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <section className="py-12 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Сравнивайте цены на миллионы товаров
          </h1>
          <p className="text-lg text-gray-600">
            Мы проверяем Ozon, Wildberries, Яндекс Маркет и другие площадки, чтобы вы не переплачивали.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="block w-full pl-12 pr-12 py-4 bg-white border border-gray-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none text-lg"
            placeholder="Поиск товаров (например, iPhone 15 Pro)..."
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute inset-y-0 right-0 pr-4 flex items-center"
            >
              <X className="h-5 w-5 text-gray-400 hover:text-gray-600" />
            </button>
          )}
        </form>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <span className="text-sm text-gray-500 py-1">Часто ищут:</span>
          {['AirPods Pro', 'Кофемашина', 'Телевизор LG', 'Робот-пылесос'].map((item) => (
            <button
              key={item}
              onClick={() => {
                setQuery(item);
                onSearch(item);
              }}
              className="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm text-gray-600 hover:border-blue-500 hover:text-blue-600 transition-colors shadow-sm"
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
