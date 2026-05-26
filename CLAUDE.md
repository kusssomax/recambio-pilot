# MVP — Reacmbio: Automotive Parts-Request Normalization

## Project Overview

User inputs a raw, messy parts/repair request (WhatsApp-style, mixed language, incomplete) → AI analyzes it → returns a structured `AnalysisResponse` JSON → frontend renders it as a human-readable digest + raw JSON.

The agent normalizes intake: extracts vehicle data, identifies the requested part/category, flags missing data, assesses quote-readiness, and drafts a reply to the client or workshop.

**MVP scope:** no auth, no database, local development only.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend framework | React + TypeScript + Vite |
| Styling | Tailwind CSS + shadcn/ui |
| API layer | TanStack Query (mutations) |
| HTTP client | Native fetch |
| Backend | Node.js + Express + TypeScript |
| AI SDK | @google/generative-ai |
| AI model | Gemini 2.5 Flash (Google AI Studio) |

---

## Architecture Decisions

- **Frontend structure:** Feature-Based (`/features/analysis/...`)
- **Backend structure:** Layered (routes → controllers → services)
- **Types:** Duplicated in both `client` and `server` — no shared package for MVP
- **Agent output:** Single valid JSON object with two keys: `humanReadable` (markdown string) + `data` (structured `PartsRequestAnalysis`)
- **Streaming:** Disabled — standard request/response
- **Auth / Database:** Not implemented in MVP

---

## Folder Structure

```
/MVP Reacmbio Pilot
  /client
    /src
      /features
        /analysis
          /components
            InputForm.tsx           ← textarea + submit button
            AnalysisResult.tsx      ← tabs: Аналіз / JSON
            AnalysisSession.tsx     ← session wrapper (state orchestration)
            SessionAnalysisCard.tsx ← individual section card
          /hooks
            useAnalysis.ts          ← TanStack Query mutation
          /types
            analysis.types.ts       ← PartsRequestAnalysis + AnalysisResponse
          index.ts
      /shared
        /components
          Layout.tsx
          Header.tsx
        /lib
          api.ts                    ← analyzeText fetch function
      /components/ui                ← shadcn components
      App.tsx
      main.tsx

  /server
    /src
      /routes
        analysis.routes.ts          ← POST /api/analyze
      /controllers
        analysis.controller.ts
      /services
        analysis.service.ts         ← Gemini API call
      /prompts
        systemPrompt.ts             ← system prompt for normalization
      /types
        analysis.types.ts
      /middleware
        errorHandler.ts
      app.ts
      server.ts
    .env                            ← GOOGLE_AI_API_KEY
```

---

## Key Types

```typescript
type PartsRequestAnalysis = {
  requestSummary: string;
  requestType: "unknown_part" | "known_reference" | "brand_comparison" | "availability_check" | "urgent_same_day" | "diagnostic_style" | "other";
  actorType: "workshop" | "end_customer" | "unknown";
  vehicle: {
    plate?: string; vin?: string; make?: string; model?: string;
    year?: string; engine?: string; engineCode?: string;
  };
  requestedItem: {
    rawDescription: string;
    probablePartCategory?: string; probablePartName?: string;
    sideOrPosition?: string; axle?: string;
  };
  commercialContext: {
    urgency: "low" | "medium" | "high";
    budgetSensitivity: "low" | "medium" | "high" | "unknown";
    prefersCheapOption: boolean; prefersQualityOption: boolean; sameDayNeed: boolean;
  };
  missingData: string[];
  extractedSignals: string[];
  riskFlags: string[];
  clarifyingQuestions: string[];
  quoteReadiness: "low" | "medium" | "high";
  nextBestAction: string;
  responseDraft: string;
};

type AnalysisResponse = {
  humanReadable: string;  // full markdown analysis as a string
  data: PartsRequestAnalysis;
};
```

---

## API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/analyze` | Send user text, receive AnalysisResponse JSON |

**Request body:**
```json
{ "text": "raw parts or repair request..." }
```

**Response:**
```json
{
  "humanReadable": "## Що зрозуміло\n...\n## Чернетка відповіді...",
  "data": { "requestSummary": "...", "requestType": "...", ... }
}
```

---

## Environment

| Variable | Location | Value |
|---|---|---|
| `GOOGLE_AI_API_KEY` | `server/.env` | Your Google AI Studio API key |

- Client: `http://localhost:5173` (Vite default)
- Server: `http://localhost:3000`

---

## System Prompt

Located at `server/src/prompts/systemPrompt.ts`.

The prompt instructs the model to:
- Act as automotive workshop intake + parts-request normalization agent
- Return a single JSON object: `{ "humanReadable": "<markdown>", "data": <PartsRequestAnalysis> }`
- Respond in the same language as the user's input (humanReadable section)
- Not hallucinate part numbers — flag uncertainty explicitly
- Separate known facts from assumptions
- Draft a natural reply for workshop communication
