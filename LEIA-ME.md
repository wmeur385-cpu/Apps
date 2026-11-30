# Pátio de Voo — site do simulador (ramo separado, não mexe no resto do repositório)

- `/` abre a versão **estável**; `/teste` abre a versão de **teste** (definidas em `vercel.json` e `canais.json`).
- `v/<versão>/` é o app congelado de cada versão; publicar uma nova não altera as anteriores.
- `mundo/<município>/<versão do gerador>/` é o mundo (imutável), compartilhado entre versões do app.
- Dado público: Copernicus GLO-30, Google-Microsoft Open Buildings, OpenStreetMap (ODbL), ESA WorldCover.
