/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useMemo } from 'react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import ProductCard from './ProductCard';

const categories = [
    { key: 'All', label: 'すべて' },
    { key: 'Landing Page', label: 'LP制作' },
    { key: 'Banner', label: 'バナー' },
    { key: 'UI/UX', label: 'UI/UX' },
    { key: 'Campaign', label: 'キャンペーン' }
];

interface ProductGridProps {
  onProductClick: (product: Product) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ onProductClick }) => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="products" className="py-32 px-6 md:px-12 bg-[#F5F2EB]">
      <div className="max-w-[1800px] mx-auto">
        
        {/* Header Area */}
        <div className="flex flex-col items-center text-center mb-24 space-y-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8A29E] mb-2 block">Our Projects</span>
            <h2 className="text-4xl md:text-6xl font-serif text-[#2C2A26]">Works / 制作実績</h2>
          </div>
          <p className="max-w-xl text-[#5D5A53] font-light">
              クリックしたくなるバナー、読みたくなるページ。<br/>
              私たちの制作事例をご覧ください。
          </p>
          
          {/* Filter */}
          <div className="flex flex-wrap justify-center gap-8 pt-4 border-t border-[#D6D1C7]/50 w-full max-w-2xl">
            {categories.map(cat => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`text-sm font-medium tracking-widest pb-1 border-b transition-all duration-300 ${
                  activeCategory === cat.key 
                    ? 'border-[#2C2A26] text-[#2C2A26]' 
                    : 'border-transparent text-[#A8A29E] hover:text-[#2C2A26]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Large Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-20">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} onClick={onProductClick} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;