# Pinne-pinne-pinne (förr Märkesjakten)

Märkesappen med vardagsmärken och Pin Advisory Board.
Körs som en Cloudflare Worker med en Durable Object (SQLite) som databas.

- `src/worker.js` – API, personliga länkar (`/m/<kod>`) och databasen.
- `public/` – webbsidan.
- Deploy sker automatiskt via `.github/workflows/marken.yml` när grenen `marken` ändras.
  Kräver hemligheterna `CLOUDFLARE_API_TOKEN` och `CLOUDFLARE_ACCOUNT_ID` i repot.

Lokalt: `npm install && npx wrangler dev`.
