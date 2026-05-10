import React from 'react';
import { ShoppingBag, BarChart3, Menu } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-blue-600 p-2 rounded-lg">
            <BarChart3 className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold text-blue-600">PriceCheck</span>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 text-gray-600">
            <ShoppingBag className="w-5 h-5" />
          </button>
          <button className="p-2 text-gray-600 md:hidden">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
