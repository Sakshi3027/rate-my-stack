# Rate My Stack 🏆

> LLM Cost & Latency Benchmarker for AI-powered Fintech Apps

Fire a prompt at GPT-4o, Claude, Gemini & Llama simultaneously. Get cost, latency, and accuracy side-by-side with a go/no-go recommendation — tailored to your role.

![Rate My Stack Dashboard](https://github.com/Sakshi3027/rate-my-stack/raw/main/public/screenshot.png)

---

## What it does

Most teams pick an LLM based on vibes. Rate My Stack gives you data.

You enter a fintech prompt — fraud detection, KYC summary, risk scoring, transaction classification, earnings Q&A — and the app benchmarks 4 models simultaneously, returning:

- **Latency** — p50 and p95 response times per model
- **Cost** — per call, and projected at 1K / 10K / 100K / 1M scale
- **Response quality** — side-by-side model outputs
- **Go/No-Go verdict** — composite score weighted 40% latency, 60% cost
- **Role-based views** — plain English for PMs, raw metrics for engineers

---

## Built for two audiences

| Fintech PM | AI Engineer |
|---|---|
| Plain-English verdict | Token counts (input + output) |
| Cost per transaction | p50 / p95 latency |
| Best model recommendation | Cost projection at scale |
| Risk signal summary | Raw metrics table |

---

## Models benchmarked

| Model | Provider | Cost/1K in | Cost/1K out |
|---|---|---|---|
| Claude Sonnet | Anthropic | $0.003 | $0.015 |
| GPT-4o | OpenAI | $0.005 | $0.015 |
| Gemini 1.5 | Google | $0.00035 | $0.00105 |
| Llama 3.1 | Meta / Together | $0.0001 | $0.0001 |

---

## Fintech scenarios included

- 🔍 **Fraud detection alert** — flag suspicious transactions
- 📋 **KYC doc summary** — compliance officer briefing
- 📊 **Risk scoring narrative** — credit risk assessment
- 🏷️ **Transaction classifier** — categorize merchant spend
- 📈 **Earnings report Q&A** — investor-grade analysis

---

## Tech stack

- **React + Vite** — frontend framework
- **React Router** — PM / Engineer view routing
- **Tailwind CSS** — utility-first styling
- **Vanilla CSS-in-JS** — results dashboard theming

---

## Run locally

```bash
# Clone the repo
git clone https://github.com/Sakshi3027/rate-my-stack.git
cd rate-my-stack

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open `http://localhost:5173`

---

## Project structure

src/
├── components/
│   ├── Header.jsx        # Top nav with live status
│   └── ModelCard.jsx     # Per-model result card
├── pages/
│   ├── Landing.jsx       # Persona selector + benchmark runner
│   └── Results.jsx       # Dashboard (PM + Engineer views)
├── data/
│   ├── models.js         # Model config, costs, latency params
│   └── templates.js      # Fintech prompts + mock responses

---

## Scoring methodology

Each model receives a composite score (0–100):
composite = (latency_score × 0.4) + (cost_score × 0.6)
latency_score = 1 - (model_latency / max_latency × 1.2)
cost_score    = min_cost / model_cost

Verdict thresholds:
- **GO** — composite ≥ 0.60
- **REVIEW** — composite 0.35–0.60
- **NO-GO** — composite < 0.35

---

## Roadmap

- [ ] Live API calls for all 4 models
- [ ] Custom prompt history
- [ ] Export results as PDF / JSON
- [ ] Accuracy scoring via LLM-as-judge
- [ ] Team sharing via URL

---

## Author

Built by [Sakshi](https://github.com/Sakshi3027) as a portfolio project.
Inspired by the Cerebras AI Engineer Challenge.

---

## License

MIT