import { useMutation } from "@tanstack/react-query";
import { analyzeText } from "@/shared/lib/api";
import type { AnalysisResponse } from "../types/analysis.types";

export function useAnalysis() {
  return useMutation<AnalysisResponse, Error, string>({
    mutationFn: analyzeText,
  });
}
