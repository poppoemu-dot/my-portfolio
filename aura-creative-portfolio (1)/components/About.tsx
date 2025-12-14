/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="bg-[#EBE7DE]">
      
      {/* Introduction / Story */}
      <div className="py-24 px-6 md:px-12 max-w-[1800px] mx-auto flex flex-col md:flex-row items-start gap-16 md:gap-32">
        <div className="md:w-1/3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8A29E] mb-4 block">About Us / 私たちについて</span>
          <h2 className="text-4xl md:text-6xl font-serif text-[#2C2A26] leading-tight">
            Not just pixels. <br/> Strategy made visible.
          </h2>
          <p className="mt-6 text-[#5D5A53] text-sm font-medium tracking-wide">ただ綺麗なだけじゃない。<br/>ちゃんと意味のあるデザイン。</p>
        </div>
        <div className="md:w-2/3 max-w-2xl">
          <p className="text-lg md:text-xl text-[#5D5A53] font-light leading-relaxed mb-8">
            無理に売り込まない。整えられた情報と余白で、お客様を自然とゴールへ案内します。<br/>
            大切にしているのは「分かりやすさ」と「安心感」。美しさと使いやすさを両立し、ビジネスを支えるWebサイトを作ります。
          </p>
          {/* ▼ ここの src="..." を書き換えると画像が変更できます ▼ */}
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" 
            alt="Aura Design Studio" 
            className="w-full h-[400px] object-cover grayscale contrast-[0.9] brightness-110 mt-12"
          />
          <p className="text-sm font-medium uppercase tracking-widest text-[#A8A29E] mt-4">
            Aura Creative Studio / Tokyo
          </p>
        </div>
      </div>

      {/* Philosophy Blocks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
        <div className="order-2 lg:order-1 relative h-[500px] lg:h-auto overflow-hidden group">
           {/* ▼ ここの src="..." を書き換えると画像が変更できます ▼ */}
           <img 
             src="https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=1200" 
             alt="Sketching wireframes" 
             className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
           />
        </div>
        <div className="order-1 lg:order-2 flex flex-col justify-center p-12 lg:p-24 bg-[#D6D1C7]">
           <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#5D5A53] mb-6">APPROACH / アプローチ</span>
           <h3 className="text-4xl md:text-5xl font-serif mb-8 text-[#2C2A26] leading-tight">
             Data & <br/> Sensibility.
           </h3>
           <p className="text-lg text-[#5D5A53] font-light leading-relaxed mb-12 max-w-md">
             「数字」と「感性」のバランス。ボタンの色、文字の大きさ、すべてに理由があります。
             「なんとなく」ではなく、読みやすさとクリック率を緻密に計算してデザインします。
           </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[80vh]">
        <div className="flex flex-col justify-center p-12 lg:p-24 bg-[#2C2A26] text-[#F5F2EB]">
           <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8A29E] mb-6">EXECUTION / 制作体制</span>
           <h3 className="text-4xl md:text-5xl font-serif mb-8 text-[#F5F2EB] leading-tight">
             Speed & Precision.
           </h3>
           <p className="text-lg text-[#A8A29E] font-light leading-relaxed mb-12 max-w-md">
             サクサク動く、心地よさ。どんなに綺麗でも、表示が遅ければ意味がありません。
             最新技術を用い、スマホでも一瞬で表示されるストレスフリーなサイトを構築します。
           </p>
        </div>
        <div className="relative h-[500px] lg:h-auto overflow-hidden group">
           {/* ▼ ここの src="..." を書き換えると画像が変更できます ▼ */}
           <img 
             src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&q=80&w=1200" 
             alt="Coding on screen" 
             className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105 brightness-90"
           />
        </div>
      </div>
    </section>
  );
};

export default About;