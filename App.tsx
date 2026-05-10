import { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { ProductCard } from './components/ProductCard';
import { ProductDetails } from './components/ProductDetails';
import { mockProducts } from './data/mockProducts';
import { Product, Marketplace } from './types';
import { Filter, ChevronDown, SlidersHorizontal } from 'lucide-react';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeMarketplaces, setActiveMarketplaces] = useState<Marketplace[]>([]);
  
  const marketplaces: Marketplace[] = ['Ozon', 'Wildberries', 'Yandex Market', 'MegaMarket', 'AliExpress'];

  const filteredProducts = useMemo(() => {
    return mockProducts.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesMarketplace = activeMarketplaces.length === 0 || 
                                product.prices.some(p => activeMarketplaces.includes(p.marketplace));
      
      return matchesSearch && matchesMarketplace;
    });
  }, [searchQuery, activeMarketplaces]);

  const toggleMarketplace = (mp: Marketplace) => {
    setActiveMarketplaces(prev => 
      prev.includes(mp) ? prev.filter(m => m !== mp) : [...prev, mp]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Header />
      
      <main className="flex-1">
        <SearchBar onSearch={setSearchQuery} />

        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="w-full lg:w-64 space-y-8">
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="flex items-center gap-2 font-bold text-gray-900 mb-4">
                  <SlidersHorizontal className="w-4 h-4 text-blue-600" />
                  Маркетплейсы
                </h3>
                <div className="space-y-3">
                  {marketplaces.map((mp) => (
                    <label key={mp} className="flex items-center gap-3 group cursor-pointer">
                      <div className="relative flex items-center">
                        <input
                          type="checkbox"
                          checked={activeMarketplaces.includes(mp)}
                          onChange={() => toggleMarketplace(mp)}
                          className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 transition-all cursor-pointer"
                        />
                      </div>
                      <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
                        {mp}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="flex items-center gap-2 font-bold text-gray-900 mb-4">
                  <Filter className="w-4 h-4 text-blue-600" />
                  Категории
                </h3>
                <div className="space-y-2">
                  {['Электроника', 'Бытовая техника', 'Красота', 'Дом'].map((cat) => (
                    <button
                      key={cat}
                      className="block w-full text-left text-sm text-gray-600 hover:text-blue-600 transition-colors py-1"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  {searchQuery ? `Результаты по запросу "${searchQuery}"` : 'Популярные товары'}
                  <span className="ml-2 text-sm font-normal text-gray-500">
                    ({filteredProducts.length} товаров)
                  </span>
                </h2>
                
                <div className="flex items-center gap-2 text-sm text-gray-600 font-medium">
                  Сортировка:
                  <button className="flex items-center gap-1 text-gray-900 bg-white px-3 py-1.5 rounded-lg border border-gray-100 shadow-sm hover:border-blue-200 transition-colors">
                    По популярности
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onViewDetails={setSelectedProduct}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm">
                  <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Filter className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Ничего не найдено</h3>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setActiveMarketplaces([]);
                    }}
                    className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
                  >
                    Сбросить все
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-blue-600 p-1.5 rounded-lg">
                  <SlidersHorizontal className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">PriceCheck</span>
              </div>
              <p className="text-gray-500 text-sm max-w-sm">
                Мы помогаем находить самые выгодные предложения на популярных российских маркетплейсах.
              </p>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">© 2024 PriceCheck. Все права защищены.</p>
          </div>
        </div>
      </footer>

      {selectedProduct && (
        <ProductDetails
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}
