import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const models = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-1.5-flash-latest"];

async function main(prompt) {
  for (const model of models) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
      });
      return response.text;
    } catch (error) {
      const status = error?.status || error?.code;
      if (status === 503 || status === 429) {
        continue; // try next model
      }
      throw error; // non-recoverable error, stop
    }
  }
  throw new Error("All models are currently unavailable. Please try again later.");
}

export default main;