/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

const testimonials = [
  {
    quote: "以前のLPは情報が多すぎて離脱が多かったのですが、Auraさんにリニューアルしてもらってから、問い合わせ数が倍増しました。「余白」の大切さを実感しています。",
    author: "株式会社Wellness / マーケティング担当 M様",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200"
  },
  {
    quote: "私たちの抽象的なイメージを、期待以上のデザインに落とし込んでくれました。納品スピードも速く、キャンペーンの開始に余裕を持って間に合わせることができました。",
    author: "AppStart Inc. / 代表取締役 K様",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200"
  },
  {
    quote: "バナーひとつで、ここまでクリック率が変わるとは思いませんでした。ブランドの世界観を守りつつ、しっかりと成果を出してくれる頼もしいパートナーです。",
    author: "Maison Été / ブランドマネージャー S様",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-32 px-6 md:px-12 bg-[#EBE7DE] border-t border-[#D6D1C7]">
      <div className="max-w-[1800px] mx-auto">
        <div className="flex flex-col md:flex-row gap-16 lg:gap-24">
            
            <div className="md:w-1/3">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8A29E] mb-6 block">Testimonials</span>
                <h2 className="text-4xl md:text-5xl font-serif text-[#2C2A26] mb-8 leading-tight">
                    Trusted by <br/> Clients.
                </h2>
                <p className="text-[#5D5A53] font-light leading-relaxed">
                    私たちが何より大切にしているのは、お客様との信頼関係です。<br/>
                    実際にAura Creativeとお仕事をご一緒した方々の声をご紹介します。
                </p>
            </div>

            <div className="md:w-2/3 grid grid-cols-1 gap-8">
                {testimonials.map((item, idx) => (
                    <div key={idx} className="bg-[#F5F2EB] p-8 md:p-10 shadow-sm flex flex-col md:flex-row gap-6 items-start">
                        <div className="flex-shrink-0">
                            <img src={item.image} alt="Client" className="w-16 h-16 rounded-full object-cover grayscale opacity-80" />
                        </div>
                        <div>
                            <p className="text-lg text-[#2C2A26] font-serif italic mb-6 leading-relaxed">"{item.quote}"</p>
                            <p className="text-xs font-bold uppercase tracking-widest text-[#A8A29E]">{item.author}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
