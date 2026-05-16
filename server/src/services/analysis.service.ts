import { GoogleGenerativeAI } from "@google/generative-ai";
import { systemPrompt } from "../prompts/systemPrompt";
import { SessionAnalysis } from "../types/analysis.types";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY!);

export async function analyzeText(text: string): Promise<SessionAnalysis> {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    systemInstruction: systemPrompt,
  });

  const result = await model.generateContent(text);
  const responseText = result.response.text();

  const cleaned = responseText.replace(/^```json\s*|```\s*$/g, "").trim();

  return JSON.parse(cleaned) as SessionAnalysis;
}
