export type PartsRequestAnalysis = {
  requestSummary: string;
  requestType:
    | "unknown_part"
    | "known_reference"
    | "brand_comparison"
    | "availability_check"
    | "urgent_same_day"
    | "diagnostic_style"
    | "other";
  actorType: "workshop" | "end_customer" | "unknown";
  vehicle: {
    plate?: string;
    vin?: string;
    make?: string;
    model?: string;
    year?: string;
    engine?: string;
    engineCode?: string;
  };
  requestedItem: {
    rawDescription: string;
    probablePartCategory?: string;
    probablePartName?: string;
    sideOrPosition?: string;
    axle?: string;
  };
  commercialContext: {
    urgency: "low" | "medium" | "high";
    budgetSensitivity: "low" | "medium" | "high" | "unknown";
    prefersCheapOption: boolean;
    prefersQualityOption: boolean;
    sameDayNeed: boolean;
  };
  missingData: string[];
  extractedSignals: string[];
  riskFlags: string[];
  clarifyingQuestions: string[];
  quoteReadiness: "low" | "medium" | "high";
  nextBestAction: string;
  responseDraft: string;
};

export type AnalysisResponse = {
  humanReadable: string;
  data: PartsRequestAnalysis;
};
