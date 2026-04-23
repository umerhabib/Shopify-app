import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getPersonalizedRecommendations(orderHistory: string[]) {
  if (!orderHistory.length) return [];

  const prompt = `Based on these recently purchased items: ${orderHistory.join(", ")}, suggest 3 related high-end products. 
  Return a JSON array of objects with 'title', 'price', and 'reason' (short string in the same language as the input if possible).`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              price: { type: Type.STRING },
              reason: { type: Type.STRING }
            },
            required: ["title", "price", "reason"]
          }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (err) {
    console.error("Gemini recommendation error:", err);
    return [];
  }
}
