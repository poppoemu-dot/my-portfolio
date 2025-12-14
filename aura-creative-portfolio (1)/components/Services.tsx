/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

const services = [
  {
    num: '01',
    title: 'Landing Page',
    description: '「売れない」「増えない」悩みをデザインで解決。ただ綺麗なだけでなく、思わず行動したくなる動線とストーリーを設計します。',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&q=80&w=1200'
  },
  {
    num: '02',
    title: 'Banner Creative',
    description: 'クリックされるには理由があります。世界観を壊さず、確実に視線を奪う。CTRとブランド価値を両立させるクリエイティブを。',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=1200'
  },
  {
    num: '03',
    title: 'UI/UX Design',
    description: '使いにくいシステムは機会損失です。初めてでも迷わず使える「優しい画面」を。ユーザー心理に基づいた設計で離脱を防ぎます。',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=1200'
  }
];

const Services: React.FC = () => {
  return (
    <section className="py-32 px-6 md:px-12 bg-[#F5F2EB] relative overflow-hidden" id="services-section">
      <div className="max-w-[1800px] mx-auto">
        <div className="mb-32 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8A29E] mb-6 block">Service / サービス内容</span>
            <h2 className="text-5xl md:text-7xl font-serif text-[#2C2A26] leading-none">
                What We Do<br/>
                <span className="text-2xl md:text-4xl block mt-4 font-sans font-light tracking-wide opacity-80">提供できる価値</span>
            </h2>
            <p className="mt-8 max-w-xl text-xl text-[#5D5A53] font-light leading-relaxed border-l border-[#D6D1C7] pl-8 mx-auto md:mx-0">
                単なる装飾ではなく、<br/>
                ビジネスの課題を解決するためのデザインを。
            </p>
        </div>

        <div className="flex flex-col gap-32 md:gap-48">
          {services.map((service, idx) => (
            <div 
                key={idx} 
                className={`flex flex-col md:flex-row items-center gap-12 md:gap-24 relative ${
                    idx % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
            >
              {/* Text Side */}
              <div className="flex-1 relative z-10 w-full">
                 {/* Giant Number Background */}
                 <span className={`absolute -top-20 md:-top-32 text-[10rem] md:text-[15rem] font-serif text-[#EBE7DE] select-none pointer-events-none leading-none z-0 ${
                     idx % 2 === 1 ? '-right-12 md:-right-24' : '-left-12 md:-left-24'
                 }`}>
                    {service.num}
                 </span>
                 
                 <div className="relative z-10 pt-12 md:pt-0">
                    <h3 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#2C2A26] mb-8 leading-tight">
                        {service.title}
                    </h3>
                    <p className="text-[#5D5A53] font-light leading-relaxed text-lg mb-10 max-w-md">
                        {service.description}
                    </p>
                    <div className="group/btn inline-flex items-center gap-3 cursor-pointer">
                        <span className="text-xs font-bold uppercase tracking-widest text-[#2C2A26] border-b border-[#2C2A26] pb-1 group-hover/btn:border-transparent transition-colors">詳細を見る</span>
                        <div className="w-8 h-[1px] bg-[#2C2A26] group-hover/btn:w-12 transition-all duration-300"></div>
                    </div>
                 </div>
              </div>

              {/* Image Side */}
              <div className="flex-1 w-full pl-4 pb-4 md:pl-0 md:pb-0">
                  <div className="relative w-full aspect-[4/3] md:aspect-[5/4] group">
                    {/* Decorative Frame */}
                    <div className={`absolute inset-0 border border-[#2C2A26] transition-transform duration-700 z-0 ${
                         idx % 2 === 0 
                            ? 'translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2' 
                            : '-translate-x-4 translate-y-4 group-hover:-translate-x-2 group-hover:translate-y-2'
                    }`}></div>

                    {/* Image Container */}
                    <div className="absolute inset-0 overflow-hidden bg-[#EBE7DE] z-10">
                        <img 
                        src={service.image} 
                        alt={service.title} 
                        className="w-full h-full object-cover transition-all duration-1000 ease-out grayscale group-hover:grayscale-0 group-hover:scale-105"
                        />
                         {/* Overlay for depth */}
                        <div className="absolute inset-0 bg-[#2C2A26]/10 opacity-0 group-hover:opacity-0 transition-opacity duration-500 pointer-events-none"></div>
                    </div>
                  </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;