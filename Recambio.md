# Reacmbio — AI-інструмент нормалізації запитів на автозапчастини

## Що це таке

Reacmbio — веб-застосунок для автосервісів і постачальників запчастин. Менеджер вставляє сирий запит клієнта — з WhatsApp, телефонного запису, листа — і отримує структурований розбір: що відомо, чого бракує, яка ймовірна деталь, наскільки запит готовий до пошуку та виставлення рахунку, і чернетку відповіді.

Не порада клієнту. Не діагностика. Нормалізація хаосу у структуру.

---

## Як це працює — крок за кроком

```
Менеджер вставляє текст запиту
           ↓
   InputForm (React)
           ↓
   POST /api/analyze (fetch)
           ↓
   Express сервер
           ↓
   Gemini 2.5 Flash API
           ↓
   AnalysisResponse JSON
   { humanReadable, data }
           ↓
   AnalysisResult (React)
   Таби: Аналіз / JSON
           ↓
   Менеджер бачить розбір
```

### 1. Введення запиту

Одна сторінка. Textarea, кнопка «Аналізувати». Без реєстрації.

Приклади вхідних запитів:
- `"Seat Ibiza 2012, шумить спереду, треба аморт чи щось по ходовій"`
- `"BMW E46 320d, є номер запчастини 31126768520, скільки стоїть?"`
- `"Треба гальмівні колодки на Renault Megane 3, терміново сьогодні"`

### 2. Запит → Сервер

```
POST http://localhost:3000/api/analyze
Content-Type: application/json

{ "text": "...сирий запит менеджера або клієнта..." }
```

TanStack Query mutation надсилає запит через `fetch`. Під час очікування — спінер.

### 3. Сервер → Gemini

Express-контролер передає текст у сервіс. Сервіс викликає `gemini-2.5-flash` з системним промптом нормалізації.

**Системний промпт** інструктує модель:
- Не галюцинувати точні номери деталей
- Чітко розділяти відоме та припущене
- Відповідати мовою вхідного запиту (для humanReadable)
- Повертати єдиний валідний JSON без markdown-обгорток

### 4. Gemini → JSON

Модель повертає об'єкт з двома ключами:

```json
{
  "humanReadable": "## Що зрозуміло\n...\n## Чернетка відповіді клієнту\n...",
  "data": {
    "requestSummary": "Клієнт шукає амортизатор або деталь ходової на Seat Ibiza 2012",
    "requestType": "unknown_part",
    "actorType": "end_customer",
    "vehicle": { "make": "Seat", "model": "Ibiza", "year": "2012" },
    "requestedItem": {
      "rawDescription": "шумить спереду, треба аморт чи щось по ходовій",
      "probablePartCategory": "ходова частина",
      "probablePartName": "амортизатор передній"
    },
    "commercialContext": {
      "urgency": "medium",
      "budgetSensitivity": "unknown",
      "prefersCheapOption": false,
      "prefersQualityOption": false,
      "sameDayNeed": false
    },
    "missingData": ["VIN або держномер", "сторона (ліво/право)", "пробіг"],
    "extractedSignals": ["шум спереду", "невизначена деталь ходової"],
    "riskFlags": [],
    "clarifyingQuestions": ["З якого боку шумить?", "Є VIN або держномер?"],
    "quoteReadiness": "low",
    "nextBestAction": "Уточнити сторону та VIN перед пошуком",
    "responseDraft": "Добрий день! Уточніть, будь ласка, з якого боку шумить і чи є VIN або держномер — підберемо точніше."
  }
}
```

### 5. JSON → Екран

Результат відображається у двох табах:

**Аналіз** — `humanReadable` розбивається на секції за заголовками `## ...`:
- Що зрозуміло
- Що не вистачає
- Який це тип запиту
- Яка ймовірна категорія деталі / робіт
- Наскільки запит готовий до quote
- Які уточнюючі питання потрібні
- Один наступний крок
- Чернетка відповіді клієнту / workshop

**JSON** — сире `data` з кнопкою «Копіювати» для подальшого використання в CRM або пошуку.

---

## Що приходить на вхід

| Параметр | Тип | Опис |
|---|---|---|
| `text` | `string` | Будь-який текст: WhatsApp, аудіозапис, листування — будь-якою мовою |

---

## Що виходить на виході

### humanReadable
Markdown-текст з 8 секціями — готовий до читання менеджером.

### data (PartsRequestAnalysis)

| Поле | Тип | Що містить |
|---|---|---|
| `requestSummary` | `string` | Короткий підсумок запиту |
| `requestType` | enum | Тип: `unknown_part`, `known_reference`, `brand_comparison`, `availability_check`, `urgent_same_day`, `diagnostic_style`, `other` |
| `actorType` | enum | Хто звертається: `workshop`, `end_customer`, `unknown` |
| `vehicle` | object | Марка, модель, рік, VIN, двигун тощо (опціонально) |
| `requestedItem` | object | Сирий опис, ймовірна категорія, назва, сторона, вісь |
| `commercialContext` | object | Терміновість, цінова чутливість, потреба сьогодні |
| `missingData` | `string[]` | Чого бракує для повноцінного пошуку |
| `extractedSignals` | `string[]` | Сигнали, витягнуті з тексту |
| `riskFlags` | `string[]` | Потенційні проблеми або невідповідності |
| `clarifyingQuestions` | `string[]` | Питання для уточнення |
| `quoteReadiness` | enum | `low`, `medium`, `high` |
| `nextBestAction` | `string` | Один наступний крок |
| `responseDraft` | `string` | Чернетка відповіді клієнту або воркшопу |

---

## Стек технологій

| Шар | Технологія |
|---|---|
| Frontend | React + TypeScript + Vite |
| Стилізація | Tailwind CSS + shadcn/ui |
| State / запити | TanStack Query (mutations) |
| HTTP | Native fetch |
| Backend | Node.js + Express + TypeScript |
| AI SDK | @google/generative-ai |
| AI модель | Gemini 2.5 Flash |

---

## Структура проекту

```
/MVP Reacmbio Pilot
  /client
    /src
      /features/analysis/
        /components
          InputForm.tsx           ← textarea + кнопка
          AnalysisResult.tsx      ← таби Аналіз / JSON
          AnalysisSession.tsx     ← оркестрація стану сесії
          SessionAnalysisCard.tsx ← картка окремої секції
        /hooks
          useAnalysis.ts          ← TanStack mutation
        /types
          analysis.types.ts       ← PartsRequestAnalysis + AnalysisResponse
      /shared
        /components
          Layout.tsx
          Header.tsx
        /lib
          api.ts                  ← analyzeText fetch-функція
      /components/ui              ← shadcn компоненти
      App.tsx
      main.tsx

  /server
    /src
      /routes
        analysis.routes.ts        ← POST /api/analyze
      /controllers
        analysis.controller.ts
      /services
        analysis.service.ts       ← виклик Gemini API
      /prompts
        systemPrompt.ts           ← системний промпт нормалізації
      /types
        analysis.types.ts
      /middleware
        errorHandler.ts
      app.ts
      server.ts
    .env                          ← GOOGLE_AI_API_KEY
```

---

## Запуск локально

```bash
# Сервер
cd server
cp .env.example .env
# додати GOOGLE_AI_API_KEY у .env
npm install
npm run dev   # порт 3000

# Клієнт
cd client
npm install
npm run dev   # порт 5173
```

---

## MVP межі

- Немає авторизації
- Немає бази даних — один запит = один результат, без збереження
- Локальна розробка тільки
- Один сеанс живе тільки в пам'яті браузера
