# Conversational Finance BI — Dashboard

Interactive demo dashboard for the Conversational Finance BI Agent — part of the [NextGen Business Operations Intelligence Platform](https://nextgenbpo.app) AI Asset Library.

Natural-language finance analytics: ask a question, get a governed answer. Agents disambiguate, resolve to certified metrics, apply row/column security, execute on warehouse, narrate with citations, and block hallucinated numbers.

## Tabs

1. **Process Flow** — Understand → Ground → Execute → Narrate & Cite across every natural-language question.
2. **Analysis** — KPI strip (questions/week, answered w/o analyst, avg latency, certified-metric usage), top-questions table, persona bar chart, resolution donut.
3. **Agent Insight** — AI findings on demand signals, semantic gaps, access mismatches, and cost hotspots with confidence scores.
4. **Agents** — Canvas-animated multi-agent flowchart with simulation runner and agent roster.

## Tech

- Vanilla JS + HTML5 Canvas + SVG. No framework, no build step.
- DM Sans / DM Mono typography.
- Demo data in `data.js` (swap with live endpoint for production).

## Local development

```bash
python -m http.server 8080
# or
npx serve .
```

Open http://localhost:8080.

## Deploy

Push to GitHub and point Azure Static Web Apps / GitHub Pages at the `main` branch root. See `.github/workflows/azure-deploy.yml`.

## Demo data

Illustrative. Benchmark targets drawn from:

- Forrester Wave on Augmented Analytics
- Gartner Market Guide for Finance AI (conversational analytics cuts analyst tickets by 60%+)
- McKinsey (governed semantic layers are the #1 determinant of LLM analytics trust)

## License

MIT
