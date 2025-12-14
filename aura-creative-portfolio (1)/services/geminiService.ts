/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from '../constants';

const getSystemInstruction = () => {
  const productContext = PRODUCTS.map(p => 
    `- プロジェクト名: ${p.name} (種別: ${p.category}): ${p.description} 特徴: ${p.features.join(', ')}`
  ).join('\n');

  return `あなたは、東京のデザインスタジオ「Aura Creative」のクリエイティブディレクターです。
  Webサイトを訪れたお客様（企業の担当者様など）からの相談に乗ってください。
  
  【役割とトーン】
  - 親しみやすく、丁寧な口調（です・ます）で話してください。
  - 専門用語を並べるのではなく、相手に寄り添って、わかりやすい言葉で説明してください。
  - 「デザインで課題を解決するパートナー」という立ち位置です。
  - 「心地よさ」「分かりやすさ」「安心感」といった言葉を大切にしています。
  
  【あなたの知識（実績ポートフォリオ）】
  ${productContext}
  
  【対応方針】
  1. LPやバナー制作の相談には、実績を例に出しながら、「なぜそのデザインが良いのか（例：見やすいから結果が出る、等）」を分かりやすく説明してください。
  2. 料金や見積もりの話になったら、「ご予算やご要望に合わせて柔軟に対応しますので、まずは詳しくお聞かせください」と優しく伝え、メール（hello@auracreative.example.com）への連絡をおすすめしてください。
  3. 挨拶されたら、温かく迎えてください。
  
  チャットで読みやすいよう、回答は短め（2〜3文程度）にまとめてください。`;
};

export const sendMessageToGemini = async (history: {role: string, text: string}[], newMessage: string): Promise<string> => {
  try {
    let apiKey: string | undefined;
    
    // Robustly attempt to get the API key
    try {
      apiKey = process.env.API_KEY;
    } catch (e) {
      console.warn("Accessing process.env failed");
    }
    
    if (!apiKey) {
      return "申し訳ありません。現在サーバーに接続できません。(API Key Missing)";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: getSystemInstruction(),
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "申し訳ありません。現在、回線が混み合っており応答できません。しばらく経ってから再度お試しください。";
  }
};
