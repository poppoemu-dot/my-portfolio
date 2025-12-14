/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { Product, JournalArticle } from './types';

// ==========================================
// 画像の変更方法について
// ==========================================
// 各項目の 'imageUrl' や 'image' の部分にあるURL（'https://...'）を
// 使用したい画像のURLに書き換えることで、サイト上の画像を差し替えることができます。
// Unsplashなどの画像URLや、ご自身でアップロードした画像のURLを指定してください。

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Neon Fitness / Launch LP',
    tagline: 'やる気を引き出す、没入感のあるページ。',
    description: 'フィットネスアプリの紹介ページ。黒を基調にしたデザインで、「今すぐ始めたい」という気持ちを盛り上げます。',
    longDescription: '新アプリ「Neon」のLP制作。情報を並べるだけでなく、スクロールでワクワクする動きを実装。「使ってみたい」と思わせる仕掛けで、事前登録数は目標を大幅に上回りました。',
    price: 0,
    category: 'Landing Page',
    // ▼ ここでメイン画像を指定しています
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?auto=format&fit=crop&q=80&w=1200'
    ],
    features: ['クリックしたくなるボタン設計', '目に優しいダークモード', 'スマホでも高速表示']
  },
  {
    id: 'p2',
    name: 'Maison Été / Summer Campaign',
    tagline: 'ブランドの「らしさ」が伝わるバナー。',
    description: 'アパレルブランドの夏キャンペーン。売り込み感を抑え、雑誌の1ページのような雰囲気に。',
    longDescription: '派手な「セール」の文字はブランドイメージを損ねることも。余白を使い、写真の良さを引き立てることで、ファンの好意を維持。結果、サイト訪問数が昨年比20%向上しました。',
    price: 0,
    category: 'Banner',
    // ▼ ここでメイン画像を指定しています
    imageUrl: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=1200',
    gallery: [
        'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1555596873-403487c67787?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1200'
    ],
    features: ['動きのあるHTMLバナー', '各種サイズ展開', '動画広告制作']
  },
  {
    id: 'p3',
    name: 'The Eco-Lodge / Booking UI',
    tagline: '旅の始まりから、心地よく。',
    description: 'ホテルの予約画面。「面倒な入力作業」を「旅への期待」に変える工夫を詰め込みました。',
    longDescription: '使いにくい予約画面は旅行気分を台無しにします。入力項目を整理し、美しい現地の写真を背景に配置。入力完了率を改善し、離脱を大幅に防ぎました。',
    price: 0,
    category: 'UI/UX',
    // ▼ ここでメイン画像を指定しています
    imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200',
    gallery: [
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1449156493391-d2cfa28e468b?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1200'
    ],
    features: ['迷わない画面設計', '読みやすい文字サイズ', 'スムーズな操作感']
  },
  {
    id: 'p4',
    name: 'Global Tech Summit 2025',
    tagline: 'テクノロジーを、もっと身近に。',
    description: 'ITイベントのトータルデザイン。冷たい印象になりがちなITを、親しみやすく表現。',
    longDescription: '「技術」だけでなく「人」にフォーカス。柔らかい色と曲線を使い、親しみやすさを演出。Webでのチケット販売から当日の会場案内まで統一し、迷わない動線を作りました。',
    price: 0,
    category: 'Campaign',
    // ▼ ここでメイン画像を指定しています
    imageUrl: 'https://images.unsplash.com/photo-1505373877741-60a9450989fa?auto=format&fit=crop&q=80&w=1200',
    gallery: [
        'https://images.unsplash.com/photo-1505373877741-60a9450989fa?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1544531696-8d5543c8d37a?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1504384308090-c54be3852f33?auto=format&fit=crop&q=80&w=1200'
    ],
    features: ['イベント全体のアートディレクション', '動画制作', 'SNS発信サポート']
  },
  {
    id: 'p5',
    name: 'Pure Skin / Organic LP',
    tagline: '誠実さを伝える、透明感のあるデザイン。',
    description: 'オーガニックスキンケアの製品ページ。商品の良さを嘘偽りなく伝える、クリーンなデザイン。',
    longDescription: '「本当に肌にいいの？」という疑問に答えるため、成分説明を分かりやすく、信頼感あるレイアウトで表現。スクロール時のふわっとした演出で、肌への優しさを視覚化しました。',
    price: 0,
    category: 'Landing Page',
    // ▼ ここでメイン画像を指定しています
    imageUrl: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=1200',
    gallery: [
        'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1571781926291-280553fd1f54?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?auto=format&fit=crop&q=80&w=1200'
    ],
    features: ['商品のストーリー紹介', '高速なページ表示', 'SEO対策']
  },
  {
    id: 'p6',
    name: 'FinFlow Dashboard',
    tagline: '難しいデータを、ひと目で分かりやすく。',
    description: '資産管理ツールの管理画面。複雑な数字の羅列を、スッキリと見やすいグラフに。',
    longDescription: 'プロ向けの機能を残しつつ、直感的に使える画面へ。「今、何をすべきか」が即座に分かるよう情報の優先度を整理。作業時間が大幅に短縮されたと好評です。',
    price: 0,
    category: 'UI/UX',
    // ▼ ここでメイン画像を指定しています
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
    gallery: [
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200',
        'https://images.unsplash.com/photo-1551033406-611cf9a28f67?auto=format&fit=crop&q=80&w=1200'
    ],
    features: ['直感的なグラフデザイン', '視認性の高い配色', '目に優しい画面設定']
  }
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
    {
        id: 1,
        title: "「余白」があるから、読みやすい。",
        date: "May 10, 2025",
        excerpt: "詰め込みすぎていませんか？スペースを空けることで、本当に伝えたいことが伝わります。",
        // ▼ 記事のサムネイル画像
        image: "https://images.unsplash.com/photo-1499750310159-5298019773dd?auto=format&fit=crop&q=80&w=1200",
        content: React.createElement(React.Fragment, null,
            React.createElement("p", { className: "mb-6 first-letter:text-5xl first-letter:font-serif first-letter:mr-3 first-letter:float-left text-[#5D5A53]" },
                "情報で溢れる画面。文字がびっしり詰まったページは、見るだけで疲れてしまいます。"
            ),
            React.createElement("p", { className: "mb-8 text-[#5D5A53]" },
                "「余白」はただの空白ではなく、読み手が「ひと呼吸つく場所」であり、視線の道しるべです。無理に飾らず、伝えたいことだけを残す。それが結果的に、お客様の反応を高めます。"
            ),
            React.createElement("blockquote", { className: "border-l-2 border-[#2C2A26] pl-6 italic text-xl text-[#2C2A26] my-10 font-serif" },
                "\"引き算のデザインが、一番伝わる。\""
            ),
            React.createElement("p", { className: "mb-6 text-[#5D5A53]" },
                "文字を減らし、行間を広げるだけで、最後まで読まれる確率は上がります。美しさと使いやすさは、常にセットで考えるべきものです。"
            )
        )
    },
    {
        id: 2,
        title: "嫌われないバナーの作り方。",
        date: "April 22, 2025",
        excerpt: "派手に点滅させなくても、クリックはされます。ブランドを大切にする広告の話。",
        image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=1200",
        content: React.createElement(React.Fragment, null,
            React.createElement("p", { className: "mb-6 text-[#5D5A53]" },
                "目立とうとして、派手な色で点滅させていませんか？「うっとうしい」と思われては逆効果です。"
            ),
            React.createElement("p", { className: "mb-8 text-[#5D5A53]" },
                "大切なのは、無理に振り向かせるのではなく、自然と興味を引くこと。ふわりとした動きや美しい写真を使えば、ブランドの品格を守りつつ、しっかりとクリックされるバナーが作れます。"
            )
        )
    },
    {
        id: 3,
        title: "作る前から、完成形を見据える。",
        date: "April 05, 2025",
        excerpt: "絵を描くだけがデザインではありません。実際にどう動くかまで考えて作っています。",
        image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=1200",
        content: React.createElement(React.Fragment, null,
            React.createElement("p", { className: "mb-6 text-[#5D5A53]" },
                "どんなに綺麗なデザイン画も、実際のサイトで「使いにくい」「重い」となっては無意味です。"
            ),
             React.createElement("div", { className: "my-12 p-8 bg-[#2C2A26] text-[#F5F2EB] font-serif italic text-center" },
                React.createElement("p", { className: "mb-2" }, "Design is thinking made visual."),
                React.createElement("p", null, "デザインは、見た目だけでなく「仕組み」も作ること。")
            ),
            React.createElement("p", { className: "mb-6 text-[#5D5A53]" },
                "私たちは制作前から「スマホでの見え方」や「読み込み速度」を検証します。エンジニア視点を持つことで、トラブルが少なく、高品質なサイトをスムーズにお届けできます。"
            )
        )
    }
];

export const BRAND_NAME = 'Aura Creative';
export const PRIMARY_COLOR = 'stone-900'; 
export const ACCENT_COLOR = 'stone-500';