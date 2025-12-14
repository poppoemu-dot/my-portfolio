/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

const CallToAction: React.FC = () => {
  return (
    <section className="relative py-48 px-6 overflow-hidden bg-[#2C2A26]">
      {/* Background Image - Changed from fixed to absolute for stability */}
      <div className="absolute inset-0 z-0">
         <img 
            src="https://images.unsplash.com/photo-1506784365847-bbad939e9335?auto=format&fit=crop&q=80&w=2000" 
            alt="Collaboration" 
            className="w-full h-full object-cover absolute inset-0 -z-10 grayscale brightness-[0.4]"
         />
         <div className="absolute inset-0 bg-gradient-to-t from-[#2C2A26] via-[#2C2A26]/50 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center text-[#F5F2EB] opacity-0" id="cta-content">
        <span className="block text-xs font-bold uppercase tracking-[0.3em] mb-8 text-white/60">Contact / お問い合わせ</span>
        
        <h2 className="text-6xl md:text-8xl font-serif mb-12 leading-tight">
          Let's create <br/> <span className="italic font-light text-[#A8A29E]">silence</span> & impact.
        </h2>
        
        <p className="text-lg md:text-xl font-light opacity-80 mb-16 max-w-2xl mx-auto leading-loose">
          まだ伝えきれていない魅力を。<br/>
          ノイズを取り除き、本質だけをデザインする。<br/>
          その先に、本当の「成果」が待っています。
        </p>
        
        <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
            <a 
                href="mailto:hello@auracreative.example.com"
                className="group relative px-12 py-5 bg-[#F5F2EB] text-[#2C2A26] rounded-full text-sm font-bold uppercase tracking-widest overflow-hidden hover:scale-105 transition-all duration-500"
            >
                <span className="relative z-10">プロジェクトを相談する</span>
                <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </a>
            
            <a 
                href="#products"
                className="group flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-[#F5F2EB] hover:text-white transition-colors"
            >
                <span>実績一覧に戻る</span>
                <span className="block w-8 h-[1px] bg-white transition-all duration-300 group-hover:w-12"></span>
            </a>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;