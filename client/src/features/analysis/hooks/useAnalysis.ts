import { useMutation } from "@tanstack/react-query";
import { analyzeText } from "@/shared/lib/api";
import type { SessionAnalysis } from "../types/analysis.types";

export function useAnalysis() {
  return useMutation<SessionAnalysis, Error, string>({
    mutationFn: analyzeText,
  });
}
