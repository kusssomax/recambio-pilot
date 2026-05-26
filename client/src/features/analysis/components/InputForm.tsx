import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAnalysis } from "../hooks/useAnalysis";
import type { AnalysisResponse } from "../types/analysis.types";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  onResult: (result: AnalysisResponse) => void;
  mutate: ReturnType<typeof useAnalysis>["mutate"];
  isPending: ReturnType<typeof useAnalysis>["isPending"];
};

export function InputForm({ onResult, mutate, isPending }: Props) {
  const [text, setText] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    mutate(text, { onSuccess: onResult });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-xl mx-auto">
      <Textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Seat Ibiza 2012, шумить спереду, треба аморт чи щось по ходовій..."
        rows={8}
        className="w-full"
      />
      <Button type="submit" disabled={isPending || !text.trim()}>
        {isPending ? "Аналізую..." : "Аналізувати"}
      </Button>
    </form>
  );
}
