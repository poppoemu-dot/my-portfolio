/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack }) => {

  const handleInquire = () => {
      // For now, simple mailto or alert. In production, this would open a modal or scroll to contact form.
      window.location.href = `mailto:hello@auracreative.example.com?subject=Inquiry about project: ${product.name}`;
  };

  return (
    <div className="pt-24 min-h-screen bg-[#F5F2EB] animate-fade-in-up">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 pb-24">
        
        {/* Breadcrumb / Back */}
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#A8A29E] hover:text-[#2C2A26] transition-colors mb-8"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 group-hover:-translate-x-1 transition-transform">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          実績一覧に戻る
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Left: Images */}
          <div className="flex flex-col gap-6">
            <div className="w-full aspect-[4/3] bg-[#EBE7DE] overflow-hidden border border-[#D6D1C7]">
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-full h-full object-cover animate-fade-in-up"
              />
            </div>
            {/* Additional gallery images if available */}
            {product.gallery?.slice(1).map((img, idx) => (
                <div key={idx} className="w-full aspect-[4/3] bg-[#EBE7DE] overflow-hidden border border-[#D6D1C7]">
                    <img src={img} alt={`${product.name} detail ${idx}`} className="w-full h-full object-cover" />
                </div>
            ))}
          </div>

          {/* Right: Details */}
          <div className="flex flex-col justify-start max-w-xl sticky top-24 self-start">
             <span className="text-sm font-bold text-[#A8A29E] uppercase tracking-widest mb-4">{product.category}</span>
             <h1 className="text-3xl md:text-5xl font-serif text-[#2C2A26] mb-6 leading-tight">{product.name}</h1>
             
             <p className="text-[#5D5A53] leading-relaxed font-light text-lg mb-8 border-b border-[#D6D1C7] pb-8">
               {product.longDescription || product.description}
             </p>

             <div className="flex flex-col gap-6">
               <button 
                 onClick={handleInquire}
                 className="w-full py-5 bg-[#2C2A26] text-[#F5F2EB] uppercase tracking-widest text-sm font-medium hover:bg-[#433E38] transition-colors flex items-center justify-center gap-2"
               >
                 このプロジェクトについて問い合わせる
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                 </svg>
               </button>

               <div className="bg-[#EBE7DE]/50 p-6">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-[#2C2A26] mb-4">主な施策・技術</h3>
                    <ul className="space-y-3 text-sm text-[#5D5A53]">
                        {product.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-3">
                            <span className="w-1.5 h-1.5 bg-[#2C2A26] rounded-full"></span>
                            {feature}
                        </li>
                        ))}
                    </ul>
               </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
