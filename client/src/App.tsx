import { useState } from "react";
import { Layout } from "@/shared/components/Layout";
import { InputForm, AnalysisResult } from "@/features/analysis";
import type { SessionAnalysis } from "@/features/analysis";

export default function App() {
  const [result, setResult] = useState<SessionAnalysis | null>(null);

  return (
    <Layout>
      <h1 className="text-2xl font-semibold text-foreground mb-8">
        Що зараз в голові?
      </h1>
      <InputForm onResult={setResult} />
      {result && (
        <div className="mt-8">
          <AnalysisResult result={result} />
        </div>
      )}
    </Layout>
  );
}
