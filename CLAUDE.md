# MVP — AI Self-Reflection App

## Project Overview

User inputs a free-form stream of consciousness (text) → Claude analyzes it → returns a structured `SessionAnalysis` JSON → frontend parses and renders it as a human-readable digest.

The agent does not judge or advise. It reflects: extracts the person's state, real signals, self-judgment, impulses, deeper needs, decisions to avoid today, one next action, and a short summary for their future self.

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
- **Agent output:** ONLY valid JSON — no markdown, no extra text
- **Streaming:** Disabled — standard request/response
- **Auth / Database:** Not implemented in MVP, planned for later

---

## Folder Structure

```
/MVP
  /client
    /src
      /features
        /analysis
          /components
            InputForm.tsx
            AnalysisResult.tsx
            SessionAnalysisCard.tsx
          /hooks
            useAnalysis.ts        ← TanStack Query mutation
          /types
            analysis.types.ts
          index.ts
      /shared
        /components
          /ui                     ← shadcn components
          Layout.tsx
        /lib
          api.ts                  ← base fetch config
          utils.ts
      App.tsx
      main.tsx

  /server
    /src
      /routes
        analysis.routes.ts        ← POST /analyze
      /controllers
        analysis.controller.ts
      /services
        analysis.service.ts       ← Anthropic API call
      /prompts
        systemPrompt.ts           ← Claude system prompt
      /types
        analysis.types.ts
      /middleware
        errorHandler.ts
      app.ts
      server.ts
    .env                          ← GOOGLE_AI_API_KEY
```

---

## Key Type

```typescript
type SessionAnalysis = {
  state: string;
  realSignals: string[];
  selfJudgment: string[];
  impulses: string[];
  deeperNeeds: string[];
  decisionsToAvoidToday: string[];
  nextAction: string;
  futureSelfSummary: string;
};
```

---

## API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/analyze` | Send user text, receive SessionAnalysis JSON |

**Request body:**
```json
{ "text": "user's stream of consciousness..." }
```

**Response:**
```json
{
  "state": "...",
  "realSignals": [...],
  "selfJudgment": [...],
  "impulses": [...],
  "deeperNeeds": [...],
  "decisionsToAvoidToday": [...],
  "nextAction": "...",
  "futureSelfSummary": "..."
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

The prompt instructs Claude to:
- Respond in the same language as the user's input
- Return ONLY valid JSON matching `SessionAnalysis`
- Never invent signals not present in the text
- Keep arrays empty `[]` if no signal exists for that field
