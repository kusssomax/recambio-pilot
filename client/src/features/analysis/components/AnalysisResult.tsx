import { useState } from "react";
import type { AnalysisResponse } from "../types/analysis.types";
import { Spinner } from "@/components/ui/spinner";

type Props = {
  result: AnalysisResponse | null;
  isPending: boolean;
};

function parseMarkdownSections(md: string): { heading: string; body: string }[] {
  return md.split(/\n(?=## )/).map((block) => {
    const lines = block.trim().split("\n");
    const heading = lines[0].replace(/^## /, "");
    const body = lines.slice(1).join("\n").trim();
    return { heading, body };
  });
}

export function AnalysisResult({ result, isPending }: Props) {
  const [tab, setTab] = useState<"analysis" | "json">("analysis");
  const [copied, setCopied] = useState(false);

  if (isPending) {
    return (
      <div className="w-full h-150 flex items-center justify-center">
        <Spinner className="size-7" />
      </div>
    );
  }

  if (!result) {
    return (
      <div className="h-150 flex items-center justify-center">
        <p className="text-sm text-muted-foreground">
          Результат аналізу з'явиться тут
        </p>
      </div>
    );
  }

  const sections = parseMarkdownSections(result.humanReadable);

  function handleCopy() {
    navigator.clipboard.writeText(JSON.stringify(result!.data, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex flex-col gap-0 bg-background">
      <div className="flex border-b border-border sticky top-0 bg-background z-10">
        <button
          onClick={() => setTab("analysis")}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            tab === "analysis"
              ? "border-b-2 border-foreground text-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          Аналіз
        </button>
        <button
          onClick={() => setTab("json")}
          className={`px-4 py-2 text-sm font-medium transition-colors ${
            tab === "json"
              ? "border-b-2 border-foreground text-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          JSON
        </button>
      </div>

      {tab === "analysis" && (
        <div className="flex flex-col divide-y divide-border">
          {sections.map(({ heading, body }) => (
            <div key={heading} className="px-4 py-3">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                {heading}
              </h3>
              <p className="text-sm text-foreground whitespace-pre-wrap">{body}</p>
            </div>
          ))}
        </div>
      )}

      {tab === "json" && (
        <div className="relative">
          <button
            onClick={handleCopy}
            className="absolute top-3 right-3 text-xs px-2 py-1 rounded border border-border bg-background text-muted-foreground hover:text-foreground transition-colors"
          >
            {copied ? "Скопійовано" : "Копіювати"}
          </button>
          <pre className="p-4 text-xs text-foreground overflow-x-auto whitespace-pre-wrap break-all">
            {JSON.stringify(result.data, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
