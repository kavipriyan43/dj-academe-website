
import { GoogleGenAI, Type } from "@google/genai";

export async function summarizeAbstract(abstract: string): Promise<string> {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Please provide a concise, professional 1-sentence summary of the following academic abstract for a researcher: \n\n${abstract}`,
      config: {
        temperature: 0.5,
        maxOutputTokens: 100,
      }
    });

    return response.text?.trim() || "Summary unavailable.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Could not generate summary at this time.";
  }
}
