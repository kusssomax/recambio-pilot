import { useState } from "react";
import { InputForm } from "./InputForm";
import { AnalysisResult } from "./AnalysisResult";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { AnalysisResponse } from "../types/analysis.types";
import { useAnalysis } from "../hooks/useAnalysis";

export function AnalysisSession() {
  const [result, setResult] = useState<AnalysisResponse | null>(null);
  const { mutate, isPending } = useAnalysis();

  return (
    <>
      <ScrollArea className="h-150 mb-10 border border-border rounded-md shadow-md">
        <AnalysisResult result={result} isPending={isPending} />
      </ScrollArea>



      <InputForm onResult={setResult} mutate={mutate} isPending={isPending} />
    </>
  );
}
