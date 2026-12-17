# ARA 1069 · Public Transport Lab

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

**Move three sliders — frequency, fare, fleet — and watch demand,
revenue and crowding react.** A local, private scenario bench for
public-transport experiments: no account, no telemetry, no external
network. It runs only on `127.0.0.1:10690`.

## What it does

You describe a line (frequency, fare, fleet, vehicle capacity, base
demand, reference fare/frequency, operating cost per vehicle-hour,
service hours, cycle time) and the lab projects, with assumed and
documented elasticities:

- **Effective frequency** = min(requested, fleet ÷ cycle hours) — the
  fleet can veto the timetable, and the lab says so (`fleetLimited`).
- **Demand** = base × clamp(freq ratio, 0.2–4)^**+0.45** ×
  clamp(fare ratio, 0.2–5)^**−0.35** (a free fare is clamped, never infinite).
- **Capacity/hour, served, unserved, load factor** (demand ÷ capacity).
- **Average wait** = 30 ÷ effective frequency minutes (half the headway).
- **Revenue, cost, balance and subsidy needed per day**, vehicles in
  use, a verdict (`overcrowded` / `crowded` / `balanced` / `underused`)
  and recommendation codes.

## Demo (fictional presets, 2026-12-17)

```
$ ./bin/ara1069 demo
     preset      freq/h        fare       fleet    demand/h  capacity/h        load    wait min revenue/day    cost/day balance/day     verdict
       Base           6        4.50          12         420         480       0.875           5       34020       29160        4860     crowded
More frequency           9        4.50          15       504.1         720      0.7001        3.33    40829.62       45360    -4530.38    balanced
 Lower fare           6        3.00          12         484         480      1.0084           5       25920       29160       -3240 overcrowded
Larger fleet           8        4.50          20         478         640       0.747        3.75    38721.91       38880     -158.09    balanced
```

The trade-offs are the point: more frequency cuts the wait and the
crowding but ends the day in deficit; a cheaper fare overflows the
vehicles; a larger fleet nearly breaks even.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## How to run

Requires Node.js 22+ (native TypeScript type stripping, zero
dependencies — nothing to install).

```sh
./bin/ara1069 demo                          # offline demo, 4 fictional presets
./bin/ara1069 demo --lang pt                # demo report in PT (also: es, en)
./bin/ara1069 simulate exemplo/cenario.json # simulate your scenario JSON
./bin/ara1069 simulate exemplo/cenario.json --json
./bin/ara1069 grafico                       # deterministic chart (SVG to stdout)
./bin/ara1069 serve                         # lab at http://127.0.0.1:10690/
./bin/ara1069 --version
make check                                  # tests + chart diff + demo + example
```

The web page is fully trilingual — **English by default**, Português
and Español in the selector, preference saved in `localStorage`.
Sliders for frequency/fare/fleet project live through the API; line
assumptions are editable; clicking a preset row loads it.

## API (local only)

| Route | What |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1069","porta":10690}` |
| `GET /api/demo` | the 4 fictional presets with results |
| `POST /api/simulate` | scenario JSON → full simulation |

Scenario fields: `frequencyPerHour`, `fare`, `fleetVehicles`,
`vehicleCapacity`, `baseDemandPerHour`, `referenceFare`,
`referenceFrequency`, `operatingCostPerVehicleHour`,
`serviceHoursPerDay`, `cycleHours` (optional `name`). See
[`exemplo/cenario.json`](exemplo/cenario.json). Invalid values are
rejected with a clear error (HTTP 400).

## Tests

```sh
node --test tests/*.test.ts   # or: make test
```

Core math (fleet limit, elasticities, clamps, subsidy), strong
validation, deterministic presets/demo/chart, the HTTP API, and
trilingual coverage: identical EN/PT/ES dictionary keys, selector +
saved preference + English default in the served page, and the three
READMEs linking to each other.

## Privacy

Local and private by design: binds only `127.0.0.1:10690`, zero
dependencies, no CDN, no telemetry, no external network. Your
scenarios never leave this machine.

## Honest limits

Educational simulation with **assumed, documented elasticities**
(frequency +0.45, fare −0.35, clamped ratios) over fictional or
user-typed numbers. It is **not an official forecast** and does not
replace a demand study by the operator or the responsible public
authority. Real demand also depends on land use, income, competing
modes, reliability, safety and much more that this bench ignores.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
