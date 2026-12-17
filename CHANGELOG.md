# Changelog

## 1.0.0 — 2026-12-17

- First release: ARA 1069 Public Transport Lab (Laboratório de
  Transporte Público), family 10xx Mundo Físico & Ambiente.
- Scenario simulator with assumed, documented elasticities
  (frequency +0.45, fare -0.35, clamped ratios): effective frequency
  limited by fleet/cycle, demand, capacity, served/unserved, load
  factor, average wait, vehicles in use, revenue/cost/balance and
  subsidy per day, verdict and recommendation codes, 4 comparable
  demo presets.
- CLI: `demo`, `simulate <cenario.json>`, `grafico`, `serve`,
  `--version`, `--lang en|pt|es`.
- Local API on 127.0.0.1:10690 (`/api/health`, `/api/demo`,
  `POST /api/simulate`) and a trilingual slider lab page (EN default,
  PT, ES) with a saved language preference.
- Deterministic demo (fictional presets, 2026-12-17) and chart.
