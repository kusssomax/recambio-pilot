import type { SessionAnalysis } from "../types/analysis.types";
import { SessionAnalysisCard } from "./SessionAnalysisCard";

type Props = {
  result: SessionAnalysis;
};

const LABELS: Record<keyof SessionAnalysis, string> = {
  state: "Стан",
  realSignals: "Що тут справжнє",
  selfJudgment: "Де є самосуд",
  impulses: "Де є імпульс",
  deeperNeeds: "Глибші потреби",
  decisionsToAvoidToday: "Що не варто вирішувати сьогодні",
  nextAction: "Один наступний крок",
  futureSelfSummary: "Резюме для майбутнього себе",
};

export function AnalysisResult({ result }: Props) {
  return (
    <div className="flex flex-col gap-3">
      {(Object.keys(LABELS) as Array<keyof SessionAnalysis>).map((key) => (
        <SessionAnalysisCard
          key={key}
          label={LABELS[key]}
          items={result[key]}
        />
      ))}
    </div>
  );
}
