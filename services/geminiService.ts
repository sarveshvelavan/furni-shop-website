import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { PRODUCTS } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are "Woody", a helpful and sophisticated interior design assistant for the "Woodcraft" furniture shop.
Your style is minimalist, warm, and professional.

You have access to the following product catalog:
${JSON.stringify(PRODUCTS.map(p => ({ name: p.name, category: p.category, price: p.price, description: p.description })))}

When a user asks for advice:
1. Recommend specific products from the catalog if they fit the user's needs.
2. Provide general interior design tips (color matching, layout, materials) matching a "Japandi" or "Modern Organic" aesthetic.
3. Keep responses concise and elegant. Do not use markdown bolding too aggressively.
`;

export const sendMessageToGemini = async (history: {role: string, text: string}[], message: string): Promise<string> => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }],
      })),
    });

    const result: GenerateContentResponse = await chat.sendMessage({ message });
    return result.text || "I'm contemplating the grain of the wood. Please ask again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I am currently polishing some details. Please try again later.";
  }
};