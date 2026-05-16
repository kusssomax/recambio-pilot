import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAnalysis } from "../hooks/useAnalysis";
import type { SessionAnalysis } from "../types/analysis.types";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  onResult: (result: SessionAnalysis) => void;
};

export function InputForm({ onResult }: Props) {
  const [text, setText] = useState("");
  const { mutate, isPending } = useAnalysis();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    mutate(text, { onSuccess: onResult });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Напиши що зараз в голові..."
        rows={8}
        className="w-full"
      />
      <Button type="submit" disabled={isPending || !text.trim()}>
        {isPending ? "Аналізую..." : "Проаналізувати"}
      </Button>
    </form>
  );
}
