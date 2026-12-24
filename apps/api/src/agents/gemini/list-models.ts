import { GoogleGenAI } from "@google/genai";
import "dotenv/config";

async function main(): Promise<void> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set");
  }
  const ai = new GoogleGenAI({ apiKey });
  const pager = await ai.models.list({ config: { pageSize: 100 } });
  for await (const model of pager) {
    console.log(model.name, "-", model.displayName);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});