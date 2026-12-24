import { GoogleGenAI, Type } from "@google/genai";
import "dotenv/config";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function analyzeMeal(input: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: `נתח את הארוחה הבאה (עברית, אנגלית או שילוב) והחזר הערכת קלוריות ומאקרו: "${input}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          items: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                estimated_grams: { type: Type.NUMBER },
                calories: { type: Type.NUMBER },
                protein: { type: Type.NUMBER },
                carbs: { type: Type.NUMBER },
                fat: { type: Type.NUMBER },
              },
              required: ["name", "estimated_grams", "calories", "protein", "carbs", "fat"],
            },
          },
          total_calories: { type: Type.NUMBER },
          total_protein: { type: Type.NUMBER },
          total_carbs: { type: Type.NUMBER },
          total_fat: { type: Type.NUMBER },
        },
        required: ["items", "total_calories", "total_protein", "total_carbs", "total_fat"],
      },
    },
  });

  console.log(response.text);
}

analyzeMeal("2 ביצים קשות ו-150g chicken breast");
