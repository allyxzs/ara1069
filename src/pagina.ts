// pagina.ts — trilingual lab page (EN default, PT, ES). Every UI string
// comes from DICIONARIOS; all three languages share the exact same key
// set (enforced by tests/i18n.test.ts). Preference saved in localStorage.

export const DICIONARIOS = {
  en: {
    title: "Public Transport Lab",
    subtitle: "Move the sliders and watch demand, revenue and crowding react — live, on this machine only.",
    lab: "Scenario bench · local only",
    slidersTitle: "Experiment levers",
    freq: "Frequency (vehicles/hour)", fare: "Fare", fleet: "Fleet (vehicles)",
    advanced: "Line assumptions",
    capacity: "Vehicle capacity (passengers)", baseDemand: "Base demand (passengers/hour)",
    refFare: "Reference fare", refFreq: "Reference frequency (/hour)",
    opCost: "Operating cost (per vehicle-hour)", serviceHours: "Service hours per day",
    cycle: "Cycle / round-trip time (hours)",
    results: "Projected outcome",
    demand: "Demand / hour", revenue: "Revenue / day", load: "Load (demand ÷ capacity)",
    wait: "Average wait (min)", cost: "Cost / day", balance: "Balance / day",
    subsidy: "Subsidy needed / day", served: "Served / hour", unserved: "Unserved / hour",
    effFreq: "Effective frequency / hour", vehiclesInUse: "Vehicles in use",
    fleetLimited: "Fleet-limited: the fleet cannot sustain the requested frequency.",
    verdict: "Verdict", recommendations: "Recommendations",
    presets: "Compare the demo presets (click to load)",
    thPreset: "Preset", thDemand: "Demand/h", thCapacity: "Capacity/h", thLoad: "Load",
    thWait: "Wait min", thRevenue: "Revenue/day", thCost: "Cost/day", thBalance: "Balance/day",
    error: "Could not simulate. Check the values and try again.",
    loading: "Loading presets…",
    elasticity: "Assumed elasticities: frequency +0.45, fare −0.35 (ratios clamped). Wait = half the headway.",
    verdict_overcrowded: "Overcrowded", verdict_crowded: "Crowded",
    verdict_balanced: "Balanced", verdict_underused: "Underused",
    rec_add_vehicles_or_shorten_cycle: "Add vehicles or shorten the cycle so the requested frequency is real.",
    rec_add_frequency_or_capacity: "Add frequency or larger vehicles: demand exceeds capacity.",
    rec_watch_peak_crowding: "Watch peak crowding; small growth will overflow capacity.",
    rec_reduce_wait_with_frequency: "Raise frequency to cut the long average wait.",
    rec_plan_subsidy_or_review_costs: "Plan a subsidy or review costs and fare: the day ends in deficit.",
    rec_review_frequency_or_vehicle_size: "Review frequency or vehicle size: low load with a deficit.",
    rec_protect_current_service: "Protect the current service: balanced load and non-negative balance.",
    rec_monitor_demand: "Monitor demand and re-run the experiment with fresh counts.",
    preset_base: "Base", preset_more_frequency: "More frequency",
    preset_lower_fare: "Lower fare", preset_larger_fleet: "Larger fleet",
    limits: "Honest limits: educational simulation with assumed, documented elasticities over fictional or user-typed numbers. It is not an official forecast and does not replace a demand study by the operator or the responsible public authority.",
    footer: "ARA 1069 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
  },
  pt: {
    title: "Laboratório de Transporte Público",
    subtitle: "Mexa nos sliders e veja demanda, receita e lotação reagirem — ao vivo, só nesta máquina.",
    lab: "Bancada de cenários · só local",
    slidersTitle: "Alavancas do experimento",
    freq: "Frequência (veículos/hora)", fare: "Tarifa", fleet: "Frota (veículos)",
    advanced: "Premissas da linha",
    capacity: "Capacidade do veículo (passageiros)", baseDemand: "Demanda base (passageiros/hora)",
    refFare: "Tarifa de referência", refFreq: "Frequência de referência (/hora)",
    opCost: "Custo operacional (por veículo-hora)", serviceHours: "Horas de serviço por dia",
    cycle: "Tempo de ciclo / ida e volta (horas)",
    results: "Resultado projetado",
    demand: "Demanda / hora", revenue: "Receita / dia", load: "Lotação (demanda ÷ capacidade)",
    wait: "Espera média (min)", cost: "Custo / dia", balance: "Saldo / dia",
    subsidy: "Subsídio necessário / dia", served: "Atendidos / hora", unserved: "Não atendidos / hora",
    effFreq: "Frequência efetiva / hora", vehiclesInUse: "Veículos em uso",
    fleetLimited: "Limitado pela frota: a frota não sustenta a frequência pedida.",
    verdict: "Veredito", recommendations: "Recomendações",
    presets: "Compare os presets da demo (clique para carregar)",
    thPreset: "Preset", thDemand: "Demanda/h", thCapacity: "Capacidade/h", thLoad: "Lotação",
    thWait: "Espera min", thRevenue: "Receita/dia", thCost: "Custo/dia", thBalance: "Saldo/dia",
    error: "Não foi possível simular. Confira os valores e tente de novo.",
    loading: "Carregando presets…",
    elasticity: "Elasticidades assumidas: frequência +0,45, tarifa −0,35 (razões limitadas). Espera = metade do intervalo.",
    verdict_overcrowded: "Superlotado", verdict_crowded: "Lotado",
    verdict_balanced: "Equilibrado", verdict_underused: "Subutilizado",
    rec_add_vehicles_or_shorten_cycle: "Adicione veículos ou encurte o ciclo para a frequência pedida ser real.",
    rec_add_frequency_or_capacity: "Adicione frequência ou veículos maiores: a demanda supera a capacidade.",
    rec_watch_peak_crowding: "Vigie a lotação de pico; pouco crescimento estoura a capacidade.",
    rec_reduce_wait_with_frequency: "Aumente a frequência para cortar a espera média longa.",
    rec_plan_subsidy_or_review_costs: "Planeje subsídio ou revise custos e tarifa: o dia fecha em déficit.",
    rec_review_frequency_or_vehicle_size: "Revise frequência ou tamanho do veículo: lotação baixa com déficit.",
    rec_protect_current_service: "Proteja o serviço atual: lotação equilibrada e saldo não negativo.",
    rec_monitor_demand: "Monitore a demanda e repita o experimento com contagens novas.",
    preset_base: "Base", preset_more_frequency: "Mais frequência",
    preset_lower_fare: "Tarifa menor", preset_larger_fleet: "Frota maior",
    limits: "Limites honestos: simulação educacional com elasticidades assumidas e documentadas sobre números fictícios ou digitados por você. Não é previsão oficial nem substitui estudo de demanda do operador ou do órgão público responsável.",
    footer: "ARA 1069 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
  },
  es: {
    title: "Laboratorio de Transporte Público",
    subtitle: "Mueve los controles y mira cómo reaccionan demanda, ingresos y ocupación — en vivo, solo en esta máquina.",
    lab: "Banco de escenarios · solo local",
    slidersTitle: "Palancas del experimento",
    freq: "Frecuencia (vehículos/hora)", fare: "Tarifa", fleet: "Flota (vehículos)",
    advanced: "Supuestos de la línea",
    capacity: "Capacidad del vehículo (pasajeros)", baseDemand: "Demanda base (pasajeros/hora)",
    refFare: "Tarifa de referencia", refFreq: "Frecuencia de referencia (/hora)",
    opCost: "Costo operativo (por vehículo-hora)", serviceHours: "Horas de servicio por día",
    cycle: "Tiempo de ciclo / ida y vuelta (horas)",
    results: "Resultado proyectado",
    demand: "Demanda / hora", revenue: "Ingresos / día", load: "Ocupación (demanda ÷ capacidad)",
    wait: "Espera media (min)", cost: "Costo / día", balance: "Saldo / día",
    subsidy: "Subsidio necesario / día", served: "Atendidos / hora", unserved: "No atendidos / hora",
    effFreq: "Frecuencia efectiva / hora", vehiclesInUse: "Vehículos en uso",
    fleetLimited: "Limitado por la flota: la flota no sostiene la frecuencia pedida.",
    verdict: "Veredicto", recommendations: "Recomendaciones",
    presets: "Compara los presets de la demo (clic para cargar)",
    thPreset: "Preset", thDemand: "Demanda/h", thCapacity: "Capacidad/h", thLoad: "Ocupación",
    thWait: "Espera min", thRevenue: "Ingresos/día", thCost: "Costo/día", thBalance: "Saldo/día",
    error: "No se pudo simular. Revisa los valores e inténtalo de nuevo.",
    loading: "Cargando presets…",
    elasticity: "Elasticidades supuestas: frecuencia +0,45, tarifa −0,35 (razones limitadas). Espera = mitad del intervalo.",
    verdict_overcrowded: "Sobrecargado", verdict_crowded: "Lleno",
    verdict_balanced: "Equilibrado", verdict_underused: "Subutilizado",
    rec_add_vehicles_or_shorten_cycle: "Añade vehículos o acorta el ciclo para que la frecuencia pedida sea real.",
    rec_add_frequency_or_capacity: "Añade frecuencia o vehículos mayores: la demanda supera la capacidad.",
    rec_watch_peak_crowding: "Vigila la ocupación pico; poco crecimiento desborda la capacidad.",
    rec_reduce_wait_with_frequency: "Sube la frecuencia para recortar la espera media larga.",
    rec_plan_subsidy_or_review_costs: "Planifica un subsidio o revisa costos y tarifa: el día cierra en déficit.",
    rec_review_frequency_or_vehicle_size: "Revisa frecuencia o tamaño del vehículo: baja ocupación con déficit.",
    rec_protect_current_service: "Protege el servicio actual: ocupación equilibrada y saldo no negativo.",
    rec_monitor_demand: "Monitorea la demanda y repite el experimento con conteos nuevos.",
    preset_base: "Base", preset_more_frequency: "Más frecuencia",
    preset_lower_fare: "Tarifa menor", preset_larger_fleet: "Flota mayor",
    limits: "Límites honestos: simulación educativa con elasticidades supuestas y documentadas sobre números ficticios o escritos por ti. No es un pronóstico oficial ni sustituye un estudio de demanda del operador o del organismo público responsable.",
    footer: "ARA 1069 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
  },
} as const;

export type Lang = keyof typeof DICIONARIOS;

export function paginaHtml(): string {
  const i18n = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1069 · Public Transport Lab</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#f3efff;
    background:radial-gradient(900px 500px at 85% -10%,rgba(177,140,255,.28),transparent 60%),
               radial-gradient(700px 500px at -10% 90%,rgba(45,212,191,.14),transparent 60%),#0d0a1d;min-height:100vh}
  .wrap{max-width:1180px;margin:0 auto;padding:28px 18px 40px}
  header{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start;justify-content:space-between}
  h1{font-size:clamp(28px,5vw,44px);margin:0;line-height:1.05}
  h1 .accent{color:#b18cff}
  .subtitle{color:#c4b5e8;max-width:640px;margin:8px 0 0}
  .pill{display:inline-block;padding:5px 12px;border:1px solid #4c3f7d;border-radius:999px;color:#d8ccff;font-size:13px;background:rgba(177,140,255,.10)}
  .langs{display:flex;gap:6px;background:rgba(255,255,255,.05);border:1px solid #4c3f7d;border-radius:999px;padding:5px}
  .langs button{border:0;background:transparent;color:#c4b5e8;padding:7px 16px;border-radius:999px;cursor:pointer;font-weight:700}
  .langs button.on{background:#b18cff;color:#1c1038}
  .grid{display:grid;grid-template-columns:minmax(300px,430px) 1fr;gap:18px;margin-top:22px}
  @media(max-width:820px){.grid{grid-template-columns:1fr}}
  .card{background:rgba(255,255,255,.045);border:1px solid rgba(177,140,255,.28);border-radius:22px;
    padding:20px;backdrop-filter:blur(10px);box-shadow:0 18px 50px rgba(0,0,0,.35)}
  .card h2{margin:0 0 14px;font-size:18px}
  .lever{position:relative;padding:14px 0 14px 30px;border-left:3px solid #4c3f7d;margin-left:8px}
  .lever::before{content:"";position:absolute;left:-10px;top:22px;width:15px;height:15px;border-radius:50%;
    background:#0d0a1d;border:4px solid #b18cff;box-shadow:0 0 14px rgba(177,140,255,.8)}
  .lever label{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;color:#d8ccff;font-weight:600}
  .lever output{font-size:26px;font-weight:800;color:#fff}
  input[type=range]{width:100%;accent-color:#b18cff;height:34px;cursor:pointer}
  details{margin-top:10px} summary{cursor:pointer;color:#b18cff;font-weight:700;padding:8px 0}
  .fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}
  .fields label{font-size:13px;color:#c4b5e8;display:flex;flex-direction:column;gap:5px}
  .fields input{background:rgba(0,0,0,.35);border:1px solid #4c3f7d;border-radius:12px;color:#fff;padding:9px 11px;font-size:15px;width:100%}
  .big{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px}
  .metric{background:linear-gradient(150deg,rgba(177,140,255,.20),rgba(255,255,255,.03));
    border:1px solid rgba(177,140,255,.35);border-radius:18px;padding:16px;min-width:0}
  .metric .k{color:#c4b5e8;font-size:13px;overflow-wrap:anywhere}
  .metric .v{font-size:clamp(26px,4vw,38px);font-weight:850;line-height:1.1;overflow-wrap:anywhere}
  .metric.teal{background:linear-gradient(150deg,rgba(45,212,191,.18),rgba(255,255,255,.03));border-color:rgba(45,212,191,.4)}
  .meter{height:18px;border-radius:999px;background:rgba(0,0,0,.45);border:1px solid #4c3f7d;overflow:hidden;margin:16px 0 6px}
  .meter div{height:100%;width:0;background:linear-gradient(90deg,#2dd4bf,#b18cff,#fb7185);transition:width .25s}
  .small{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:14px}
  .small div{background:rgba(0,0,0,.28);border:1px solid rgba(177,140,255,.22);border-radius:14px;padding:11px}
  .small .k{color:#a99bd6;font-size:12px}.small .v{font-size:20px;font-weight:750}
  .warn{display:none;margin-top:12px;padding:11px 14px;border-radius:14px;background:rgba(251,191,36,.14);
    border:1px solid rgba(251,191,36,.55);color:#fde68a}
  .verdict{display:inline-block;margin-top:14px;padding:7px 16px;border-radius:999px;font-weight:800;
    background:#b18cff;color:#1c1038}
  ul.recs{margin:10px 0 0;padding-left:20px;color:#e9e2ff}
  .note{color:#a99bd6;font-size:13px;margin-top:12px}
  .tablewrap{overflow-x:auto;margin-top:8px}
  table{border-collapse:collapse;width:100%;min-width:680px;font-size:14px}
  th,td{padding:9px 10px;text-align:right;border-bottom:1px solid rgba(177,140,255,.18);white-space:nowrap}
  th:first-child,td:first-child{text-align:left}
  tbody tr{cursor:pointer} tbody tr:hover{background:rgba(177,140,255,.12)}
  .neg{color:#fb7185}.pos{color:#2dd4bf}
  .limits{color:#a99bd6;font-size:13px;margin-top:18px}
  footer{color:#8f83b8;font-size:13px;margin-top:8px}
  .err{color:#fb7185;min-height:20px;margin-top:8px}
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div>
      <span class="pill" data-i18n="lab"></span>
      <h1>ARA 1069 · <span class="accent" data-i18n="title"></span></h1>
      <p class="subtitle" data-i18n="subtitle"></p>
    </div>
    <nav class="langs" aria-label="Language">
      <button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button>
    </nav>
  </header>

  <div class="grid">
    <section class="card">
      <h2 data-i18n="slidersTitle"></h2>
      <div class="lever"><label><span data-i18n="freq"></span><output id="o-freq"></output></label>
        <input type="range" id="s-frequencyPerHour" min="1" max="15" step="0.5" value="6"></div>
      <div class="lever"><label><span data-i18n="fare"></span><output id="o-fare"></output></label>
        <input type="range" id="s-fare" min="0" max="10" step="0.1" value="4.5"></div>
      <div class="lever"><label><span data-i18n="fleet"></span><output id="o-fleet"></output></label>
        <input type="range" id="s-fleetVehicles" min="2" max="30" step="1" value="12"></div>
      <details>
        <summary data-i18n="advanced"></summary>
        <div class="fields">
          <label><span data-i18n="capacity"></span><input type="number" id="n-vehicleCapacity" value="80" min="1"></label>
          <label><span data-i18n="baseDemand"></span><input type="number" id="n-baseDemandPerHour" value="420" min="1"></label>
          <label><span data-i18n="refFare"></span><input type="number" id="n-referenceFare" value="4.5" step="0.1" min="0.1"></label>
          <label><span data-i18n="refFreq"></span><input type="number" id="n-referenceFrequency" value="6" step="0.5" min="0.5"></label>
          <label><span data-i18n="opCost"></span><input type="number" id="n-operatingCostPerVehicleHour" value="180" min="0"></label>
          <label><span data-i18n="serviceHours"></span><input type="number" id="n-serviceHoursPerDay" value="18" min="1" max="24"></label>
          <label><span data-i18n="cycle"></span><input type="number" id="n-cycleHours" value="1.5" step="0.1" min="0.1"></label>
        </div>
      </details>
      <p class="note" data-i18n="elasticity"></p>
      <p class="err" id="err"></p>
    </section>

    <section class="card">
      <h2 data-i18n="results"></h2>
      <div class="big">
        <div class="metric"><div class="k" data-i18n="demand"></div><div class="v" id="r-demand">–</div></div>
        <div class="metric teal"><div class="k" data-i18n="revenue"></div><div class="v" id="r-revenue">–</div></div>
        <div class="metric"><div class="k" data-i18n="load"></div><div class="v" id="r-load">–</div></div>
      </div>
      <div class="meter"><div id="meter"></div></div>
      <div class="warn" id="fleetwarn" data-i18n="fleetLimited"></div>
      <div class="small">
        <div><div class="k" data-i18n="wait"></div><div class="v" id="r-wait">–</div></div>
        <div><div class="k" data-i18n="cost"></div><div class="v" id="r-cost">–</div></div>
        <div><div class="k" data-i18n="balance"></div><div class="v" id="r-balance">–</div></div>
        <div><div class="k" data-i18n="subsidy"></div><div class="v" id="r-subsidy">–</div></div>
        <div><div class="k" data-i18n="served"></div><div class="v" id="r-served">–</div></div>
        <div><div class="k" data-i18n="unserved"></div><div class="v" id="r-unserved">–</div></div>
        <div><div class="k" data-i18n="effFreq"></div><div class="v" id="r-eff">–</div></div>
        <div><div class="k" data-i18n="vehiclesInUse"></div><div class="v" id="r-vehicles">–</div></div>
      </div>
      <span class="verdict" id="verdict"></span>
      <h3 data-i18n="recommendations"></h3>
      <ul class="recs" id="recs"></ul>
    </section>
  </div>

  <section class="card" style="margin-top:18px">
    <h2 data-i18n="presets"></h2>
    <div class="tablewrap"><table>
      <thead><tr>
        <th data-i18n="thPreset"></th><th data-i18n="thDemand"></th><th data-i18n="thCapacity"></th>
        <th data-i18n="thLoad"></th><th data-i18n="thWait"></th><th data-i18n="thRevenue"></th>
        <th data-i18n="thCost"></th><th data-i18n="thBalance"></th>
      </tr></thead>
      <tbody id="preset-rows"><tr><td data-i18n="loading"></td></tr></tbody>
    </table></div>
  </section>

  <p class="limits" data-i18n="limits"></p>
  <footer data-i18n="footer"></footer>
</div>
<script id="i18n-data" type="application/json">${i18n}</script>
<script>
const I18N = JSON.parse(document.getElementById("i18n-data").textContent);
let lang = localStorage.getItem("ara1069-lang") || "en";
if (!I18N[lang]) lang = "en";
let last = null, presets = [], timer = null;
const $ = (id) => document.getElementById(id);
const t = (k) => I18N[lang][k] || k;
const fmt = (n, d=0) => Number(n).toLocaleString(lang === "en" ? "en-US" : lang === "pt" ? "pt-BR" : "es-ES",
  {minimumFractionDigits:d, maximumFractionDigits:d});

function scenario() {
  const s = {};
  for (const f of ["frequencyPerHour","fare","fleetVehicles"]) s[f] = Number($("s-"+f).value);
  for (const f of ["vehicleCapacity","baseDemandPerHour","referenceFare","referenceFrequency",
                   "operatingCostPerVehicleHour","serviceHoursPerDay","cycleHours"])
    s[f] = Number($("n-"+f).value);
  return s;
}
function outputs() {
  $("o-freq").textContent = fmt($("s-frequencyPerHour").value, 1) + "/h";
  $("o-fare").textContent = fmt($("s-fare").value, 2);
  $("o-fleet").textContent = $("s-fleetVehicles").value;
}
function render() {
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1069 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
  outputs();
  if (last) {
    $("r-demand").textContent = fmt(last.demandPerHour);
    $("r-revenue").textContent = fmt(last.revenuePerDay);
    $("r-load").textContent = fmt(last.loadFactor * 100) + "%";
    $("meter").style.width = Math.min(100, last.loadFactor * 100) + "%";
    $("fleetwarn").style.display = last.fleetLimited ? "block" : "none";
    $("r-wait").textContent = fmt(last.averageWaitMinutes, 1);
    $("r-cost").textContent = fmt(last.costPerDay);
    $("r-balance").textContent = fmt(last.balancePerDay);
    $("r-balance").className = "v " + (last.balancePerDay < 0 ? "neg" : "pos");
    $("r-subsidy").textContent = fmt(last.subsidyNeededPerDay);
    $("r-served").textContent = fmt(last.servedPerHour);
    $("r-unserved").textContent = fmt(last.unservedPerHour);
    $("r-eff").textContent = fmt(last.effectiveFrequencyPerHour, 1);
    $("r-vehicles").textContent = last.vehiclesInUse;
    $("verdict").textContent = t("verdict") + ": " + t("verdict_" + last.verdict);
    $("recs").innerHTML = last.recommendations.map(c => "<li>" + t("rec_" + c) + "</li>").join("");
  }
  if (presets.length) {
    $("preset-rows").innerHTML = presets.map((p, i) => {
      const r = p.result;
      return "<tr data-preset='" + i + "'><td>" + t("preset_" + p.id) + "</td><td>" + fmt(r.demandPerHour) +
        "</td><td>" + fmt(r.capacityPerHour) + "</td><td>" + fmt(r.loadFactor*100) + "%</td><td>" +
        fmt(r.averageWaitMinutes,1) + "</td><td>" + fmt(r.revenuePerDay) + "</td><td>" + fmt(r.costPerDay) +
        "</td><td class='" + (r.balancePerDay < 0 ? "neg" : "pos") + "'>" + fmt(r.balancePerDay) + "</td></tr>";
    }).join("");
    document.querySelectorAll("[data-preset]").forEach(tr => tr.onclick = () => loadPreset(Number(tr.dataset.preset)));
  }
}
async function simulate() {
  outputs();
  try {
    const res = await fetch("/api/simulate", {method:"POST", headers:{"content-type":"application/json"},
      body: JSON.stringify(scenario())});
    if (!res.ok) throw new Error("bad");
    last = await res.json(); $("err").textContent = ""; render();
  } catch { $("err").textContent = t("error"); }
}
function queue() { clearTimeout(timer); timer = setTimeout(simulate, 120); }
function loadPreset(i) {
  const s = presets[i].scenario;
  for (const f of ["frequencyPerHour","fare","fleetVehicles"]) $("s-"+f).value = s[f];
  for (const f of ["vehicleCapacity","baseDemandPerHour","referenceFare","referenceFrequency",
                   "operatingCostPerVehicleHour","serviceHoursPerDay","cycleHours"]) $("n-"+f).value = s[f];
  simulate();
}
document.querySelectorAll("input").forEach(el => el.addEventListener("input", queue));
document.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => {
  lang = b.dataset.lang; localStorage.setItem("ara1069-lang", lang); render();
});
render();
fetch("/api/demo").then(r => r.json()).then(d => { presets = d.presets; render(); }).catch(() => {});
simulate();
</script>
</body>
</html>
`;
}
