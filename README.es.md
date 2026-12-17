# ARA 1069 · Laboratorio de Transporte Público

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

**Mueve tres controles — frecuencia, tarifa, flota — y mira cómo
reaccionan demanda, ingresos y ocupación.** Un banco local y privado
de escenarios para experimentos de transporte público: sin cuenta,
sin telemetría, sin red externa. Funciona solo en `127.0.0.1:10690`.

## Qué hace

Describes una línea (frecuencia, tarifa, flota, capacidad del
vehículo, demanda base, tarifa/frecuencia de referencia, costo
operativo por vehículo-hora, horas de servicio, tiempo de ciclo) y el
laboratorio proyecta, con elasticidades supuestas y documentadas:

- **Frecuencia efectiva** = mínimo(pedida, flota ÷ horas de ciclo) —
  la flota puede vetar el horario, y el laboratorio lo avisa (`fleetLimited`).
- **Demanda** = base × clamp(razón de frecuencia, 0,2–4)^**+0,45** ×
  clamp(razón de tarifa, 0,2–5)^**−0,35** (tarifa cero se limita, nunca infinita).
- **Capacidad/hora, atendidos, no atendidos, ocupación** (demanda ÷ capacidad).
- **Espera media** = 30 ÷ frecuencia efectiva, en minutos (mitad del intervalo).
- **Ingresos, costo, saldo y subsidio necesario por día**, vehículos
  en uso, veredicto (`overcrowded` / `crowded` / `balanced` /
  `underused`) y códigos de recomendación.

## Demo (presets ficticios, 2026-12-17)

```
$ ./bin/ara1069 demo --lang es
     preset      frec/h      tarifa       flota   demanda/h capacidad/h   ocupación  espera min ingresos/día   costo/día   saldo/día    veredicto
       Base           6        4.50          12         420         480       0.875           5       34020       29160        4860      crowded
Más frecuencia           9        4.50          15       504.1         720      0.7001        3.33    40829.62       45360    -4530.38     balanced
Tarifa menor           6        3.00          12         484         480      1.0084           5       25920       29160       -3240  overcrowded
Flota mayor           8        4.50          20         478         640       0.747        3.75    38721.91       38880     -158.09     balanced
```

Los trade-offs son el punto: más frecuencia recorta la espera y la
ocupación, pero cierra el día en déficit; una tarifa menor desborda
los vehículos; una flota mayor casi empata.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Cómo ejecutar

Requiere Node.js 22+ (type stripping nativo de TypeScript, cero
dependencias — nada que instalar).

```sh
./bin/ara1069 demo                          # demo offline, 4 presets ficticios
./bin/ara1069 demo --lang es                # informe de la demo en ES (también: pt, en)
./bin/ara1069 simulate exemplo/cenario.json # simula tu JSON de escenario
./bin/ara1069 simulate exemplo/cenario.json --json
./bin/ara1069 grafico                       # gráfico determinístico (SVG en stdout)
./bin/ara1069 serve                         # laboratorio en http://127.0.0.1:10690/
./bin/ara1069 --version
make check                                  # pruebas + diff del gráfico + demo + ejemplo
```

La página web es totalmente trilingüe — **inglés por defecto**,
portugués y español en el selector, preferencia guardada en
`localStorage`. Los controles de frecuencia/tarifa/flota proyectan en
vivo vía API; los supuestos de la línea son editables; hacer clic en
una fila de preset la carga.

## API (solo local)

| Ruta | Qué |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1069","porta":10690}` |
| `GET /api/demo` | los 4 presets ficticios con resultados |
| `POST /api/simulate` | JSON de escenario → simulación completa |

Campos del escenario: `frequencyPerHour`, `fare`, `fleetVehicles`,
`vehicleCapacity`, `baseDemandPerHour`, `referenceFare`,
`referenceFrequency`, `operatingCostPerVehicleHour`,
`serviceHoursPerDay`, `cycleHours` (`name` opcional). Mira
[`exemplo/cenario.json`](exemplo/cenario.json). Los valores inválidos
se rechazan con un error claro (HTTP 400).

## Pruebas

```sh
node --test tests/*.test.ts   # o: make test
```

Matemática del núcleo (límite de la flota, elasticidades, clamps,
subsidio), validación fuerte, presets/demo/gráfico determinísticos,
la API HTTP y la cobertura trilingüe: claves idénticas en los
diccionarios EN/PT/ES, selector + preferencia guardada + inglés por
defecto en la página servida, y los tres READMEs enlazándose.

## Privacidad

Local y privado por diseño: escucha solo en `127.0.0.1:10690`, cero
dependencias, sin CDN, sin telemetría, sin red externa. Tus
escenarios nunca salen de esta máquina.

## Límites honestos

Simulación educativa con **elasticidades supuestas y documentadas**
(frecuencia +0,45, tarifa −0,35, razones limitadas) sobre números
ficticios o escritos por ti. **No es un pronóstico oficial** ni
sustituye un estudio de demanda del operador o del organismo público
responsable. La demanda real también depende del uso del suelo, los
ingresos, modos competidores, confiabilidad, seguridad y mucho más
que este banco ignora.

## Licencia

MIT © 2026 allyxzs — mira [LICENSE](LICENSE).
