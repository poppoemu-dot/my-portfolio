/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <div className="group flex flex-col gap-6 cursor-pointer opacity-0" onClick={() => onClick(product)}>
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#EBE7DE]">
        {/* Main Image: Grayscale by default, Color on hover */}
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-cover transition-all duration-1000 ease-out grayscale group-hover:grayscale-0 group-hover:scale-110"
        />
        
        {/* Subtle darkening on hover to make text pop if needed, but keeping image visible */}
        <div className="absolute inset-0 bg-[#2C2A26]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        
        {/* View Button */}
        <div className="absolute bottom-0 right-0 p-6 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
            <div className="w-14 h-14 bg-[#F5F2EB] flex items-center justify-center shadow-xl">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-6 h-6 text-[#2C2A26]">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                </svg>
            </div>
        </div>
      </div>
      
      <div className="flex flex-col gap-2">
         <div className="flex justify-between items-baseline border-b border-[#D6D1C7] pb-4 group-hover:border-[#2C2A26] transition-colors duration-500">
            <h3 className="text-2xl font-serif text-[#2C2A26] group-hover:italic transition-all">{product.name}</h3>
            <span className="text-xs font-bold uppercase tracking-widest text-[#A8A29E] group-hover:text-[#2C2A26] transition-colors">{product.category}</span>
         </div>
         <p className="text-sm text-[#5D5A53] font-light line-clamp-2 mt-2">{product.description}</p>
      </div>
    </div>
  );
};

export default ProductCard;