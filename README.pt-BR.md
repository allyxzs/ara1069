# ARA 1069 · Laboratório de Transporte Público

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

**Mexa em três sliders — frequência, tarifa, frota — e veja demanda,
receita e lotação reagirem.** Uma bancada local e privada de cenários
para experimentos de transporte público: sem conta, sem telemetria,
sem rede externa. Roda só em `127.0.0.1:10690`.

## O que faz

Você descreve uma linha (frequência, tarifa, frota, capacidade do
veículo, demanda base, tarifa/frequência de referência, custo
operacional por veículo-hora, horas de serviço, tempo de ciclo) e o
laboratório projeta, com elasticidades assumidas e documentadas:

- **Frequência efetiva** = mínimo(pedida, frota ÷ horas de ciclo) — a
  frota pode vetar o horário, e o laboratório avisa (`fleetLimited`).
- **Demanda** = base × clamp(razão de frequência, 0,2–4)^**+0,45** ×
  clamp(razão de tarifa, 0,2–5)^**−0,35** (tarifa zero é limitada, nunca infinita).
- **Capacidade/hora, atendidos, não atendidos, lotação** (demanda ÷ capacidade).
- **Espera média** = 30 ÷ frequência efetiva, em minutos (metade do intervalo).
- **Receita, custo, saldo e subsídio necessário por dia**, veículos em
  uso, veredito (`overcrowded` / `crowded` / `balanced` / `underused`)
  e códigos de recomendação.

## Demo (presets fictícios, 2026-12-17)

```
$ ./bin/ara1069 demo --lang pt
     preset      freq/h      tarifa       frota   demanda/h capacidade/h     lotação  espera min receita/dia   custo/dia   saldo/dia     veredito
       Base           6        4.50          12         420         480       0.875           5       34020       29160        4860      crowded
Mais frequência           9        4.50          15       504.1         720      0.7001        3.33    40829.62       45360    -4530.38     balanced
Tarifa menor           6        3.00          12         484         480      1.0084           5       25920       29160       -3240  overcrowded
Frota maior           8        4.50          20         478         640       0.747        3.75    38721.91       38880     -158.09     balanced
```

Os trade-offs são o ponto: mais frequência corta a espera e a
lotação, mas fecha o dia em déficit; tarifa menor estoura os
veículos; frota maior quase empata.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Como rodar

Requer Node.js 22+ (type stripping nativo de TypeScript, zero
dependências — nada para instalar).

```sh
./bin/ara1069 demo                          # demo offline, 4 presets fictícios
./bin/ara1069 demo --lang pt                # relatório da demo em PT (também: es, en)
./bin/ara1069 simulate exemplo/cenario.json # simula seu JSON de cenário
./bin/ara1069 simulate exemplo/cenario.json --json
./bin/ara1069 grafico                       # gráfico determinístico (SVG no stdout)
./bin/ara1069 serve                         # laboratório em http://127.0.0.1:10690/
./bin/ara1069 --version
make check                                  # testes + diff do gráfico + demo + exemplo
```

A página web é totalmente trilíngue — **inglês por padrão**, português
e espanhol no seletor, preferência salva em `localStorage`. Os sliders
de frequência/tarifa/frota projetam ao vivo via API; as premissas da
linha são editáveis; clicar numa linha de preset a carrega.

## API (só local)

| Rota | O quê |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1069","porta":10690}` |
| `GET /api/demo` | os 4 presets fictícios com resultados |
| `POST /api/simulate` | JSON de cenário → simulação completa |

Campos do cenário: `frequencyPerHour`, `fare`, `fleetVehicles`,
`vehicleCapacity`, `baseDemandPerHour`, `referenceFare`,
`referenceFrequency`, `operatingCostPerVehicleHour`,
`serviceHoursPerDay`, `cycleHours` (`name` opcional). Veja
[`exemplo/cenario.json`](exemplo/cenario.json). Valores inválidos são
rejeitados com erro claro (HTTP 400).

## Testes

```sh
node --test tests/*.test.ts   # ou: make test
```

Matemática do núcleo (limite da frota, elasticidades, clamps,
subsídio), validação forte, presets/demo/gráfico determinísticos, a
API HTTP e a cobertura trilíngue: chaves idênticas nos dicionários
EN/PT/ES, seletor + preferência salva + inglês padrão na página
servida, e os três READMEs se linkando.

## Privacidade

Local e privado por desenho: escuta só em `127.0.0.1:10690`, zero
dependências, sem CDN, sem telemetria, sem rede externa. Seus
cenários nunca saem desta máquina.

## Limites honestos

Simulação educacional com **elasticidades assumidas e documentadas**
(frequência +0,45, tarifa −0,35, razões limitadas) sobre números
fictícios ou digitados por você. **Não é previsão oficial** nem
substitui estudo de demanda do operador ou do órgão público
responsável. A demanda real também depende de uso do solo, renda,
modos concorrentes, confiabilidade, segurança e muito mais que esta
bancada ignora.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
