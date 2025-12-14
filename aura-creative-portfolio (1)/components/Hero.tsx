/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useEffect, useState } from 'react';

const Hero: React.FC = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Delay slightly to coordinate with App loading screen
    const timer = setTimeout(() => setLoaded(true), 2200);
    return () => clearTimeout(timer);
  }, []);

  const handleScrollDown = (e: React.MouseEvent) => {
    e.preventDefault();
    const productsSection = document.getElementById('about');
    productsSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full h-[100svh] min-h-[800px] overflow-hidden bg-[#2C2A26]">
      
      {/* Background Image with Ken Burns Effect */}
      <div className="absolute inset-0 w-full h-full opacity-60">
        <img 
            src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=2000" 
            alt="Minimalist creative studio" 
            className="w-full h-full object-cover animate-ken-burns grayscale contrast-[1.1]"
        />
        <div className="absolute inset-0 bg-[#2C2A26]/40 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#2C2A26]/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-12 max-w-[1800px] mx-auto">
        <div className="w-full max-w-4xl">
          
          {/* Label */}
          <div className={`overflow-hidden transition-all duration-1000 ${loaded ? 'opacity-100' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center gap-4 mb-8">
                <span className="h-[1px] w-12 bg-white/60"></span>
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/90">
                    Digital Design Studio / 東京のデザイン事務所
                </span>
            </div>
          </div>

          {/* Main Title - Staggered */}
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-normal text-white tracking-tight mb-8 leading-[0.9] text-shadow-lg">
            <span className={`block transition-all duration-1000 delay-100 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                Design that
            </span>
            <span className={`block italic text-[#EBE7DE] transition-all duration-1000 delay-300 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                breathes.
            </span>
          </h1>

          {/* Subtitle */}
          <p className={`max-w-xl text-lg md:text-xl text-white/80 font-light leading-relaxed mb-12 transition-all duration-1000 delay-500 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            心地よさが、結果を生む。<br/>
            静寂と余白で、心に届くデザインを。
          </p>
          
          {/* CTA */}
          <div className={`transition-all duration-1000 delay-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
             <a 
                href="#products" 
                className="group inline-flex items-center gap-4 text-white hover:text-[#EBE7DE] transition-colors"
             >
                <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center group-hover:border-white transition-colors duration-500 group-hover:bg-white/10 backdrop-blur-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className="w-5 h-5 transform group-hover:rotate-45 transition-transform duration-500">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                    </svg>
                </div>
                <span className="text-sm font-medium uppercase tracking-widest hover-underline">制作実績を見る</span>
             </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        onClick={handleScrollDown}
        className={`absolute bottom-0 right-0 z-20 flex flex-col items-center justify-end h-32 w-24 cursor-pointer group transition-opacity duration-1000 delay-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      >
         <div className="absolute top-0 right-12 h-full w-[1px] bg-white/20">
             <div className="absolute top-0 left-0 w-full h-1/2 bg-white animate-[slideDown_2s_infinite]"></div>
         </div>
         <span className="absolute bottom-12 right-[56px] text-[10px] uppercase tracking-[0.3em] text-white/60 rotate-180 [writing-mode:vertical-rl] group-hover:text-white transition-colors">
            Scroll
         </span>
      </div>
    </section>
  );
};

export default Hero;