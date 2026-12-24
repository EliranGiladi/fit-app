import { GoogleGenAI, Type } from "@google/genai";

const DEFAULT_MODEL = "gemini-3.5-flash-lite";

export interface GeminiMealItem {
  name: string;
  estimated_grams: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface GeminiMealAnalysis {
  items: GeminiMealItem[];
  total_calories: number;
  total_protein: number;
  total_carbs: number;
  total_fat: number;
}

export function createGeminiClient(apiKey: string = process.env.GEMINI_API_KEY ?? ""): GoogleGenAI {
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set");
  }
  return new GoogleGenAI({ apiKey });
}

async function requestMealAnalysis(input: string, client: GoogleGenAI, model: string): Promise<GeminiMealAnalysis> {
  const response = await client.models.generateContent({
    model,
    contents: `Break the meal described below (English, Hebrew, or a mix) into individual food items. For each item estimate grams, calories, protein, carbs, and fat. Use realistic portions when the amount is not specified. Return totals. Meal: "${input}"`,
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

  return JSON.parse(response.text ?? "null") as GeminiMealAnalysis;
}

export interface AnalyzeMealOptions {
  client?: GoogleGenAI;
  apiKey?: string;
  model?: string;
}

export async function analyzeMeal(input: string, options: AnalyzeMealOptions = {}): Promise<GeminiMealAnalysis> {
  const client = options.client ?? createGeminiClient(options.apiKey);
  const model = options.model ?? process.env.GEMINI_MODEL ?? DEFAULT_MODEL;
  return requestMealAnalysis(input, client, model);
}

if (require.main === module) {
  void import("dotenv/config").then(() => {
    const input = process.argv.slice(2).join(" ");
    if (!input) {
      console.error('usage: npx tsx apps/api/src/agents/gemini/gemini.ts "2 chicken breasts -150g"');
      return;
    }
    return analyzeMeal(input)
      .then((analysis) => console.log(JSON.stringify(analysis, null, 2)))
      .catch((error) => {
        console.error(error);
        process.exitCode = 1;
      });
  });
}