import type { AnalysisResponse } from "@/features/analysis/types/analysis.types";

const BASE_URL = "http://localhost:3000";

export async function analyzeText(text: string): Promise<AnalysisResponse> {
  const response = await fetch(`${BASE_URL}/api/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: "Unknown error" }));
    throw new Error(error.error || "Request failed");
  }

  return response.json();
}
