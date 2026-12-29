<div align="center">

<a href="https://www.ausschreibungsagenten.de">
  <img src="docs/github/hero-banner.jpg" alt="ausschreibungsagenten.de - Agent-Native Public Tender Search across 18 live sources with 11 WebMCP tools, MCP, OpenAPI, and a shared Human + Agent Go/No-Go board" width="100%" />
</a>

<br />
<br />

[![WebMCP](https://img.shields.io/badge/WebMCP-11_In--Page_Tools-38bdf8?style=for-the-badge&labelColor=0a1228)](WEBMCP.md)
[![MCP Server](https://img.shields.io/badge/MCP-Streamable_HTTP-818cf8?style=for-the-badge&labelColor=0a1228)](https://github.com/shufflethis/ausschreibungsagenten-mcp)
[![OpenAPI](https://img.shields.io/badge/REST-OpenAPI_3.1-3b82f6?style=for-the-badge&labelColor=0a1228)](https://www.ausschreibungsagenten.de/openapi.json)
[![Sources](https://img.shields.io/badge/Live_Sources-18_Connected-34d399?style=for-the-badge&labelColor=0a1228)](https://www.ausschreibungsagenten.de/api/source-status)
[![CLI](https://img.shields.io/badge/CLI-npx_ausschreibungsagenten-60a5fa?style=for-the-badge&labelColor=0a1228)](#cli-zero-dependencies)
[![License: MIT](https://img.shields.io/badge/License-MIT-94a3b8?style=for-the-badge&labelColor=0a1228)](LICENSE)

<br />

**Public tender search built natively for humans and AI agents.**<br />
18 connected procurement sources across Germany, the EU, the UK, and US federal agencies (SAM.gov).

[Live Website](https://www.ausschreibungsagenten.de) ·
[WebMCP Guide](WEBMCP.md) ·
[Developer Docs & Free API Key](https://www.ausschreibungsagenten.de/entwickler) ·
[llms.txt](https://www.ausschreibungsagenten.de/llms.txt) ·
[EU Sister Site](https://www.tender-agents.com) ·
[Deutsch (Entwicklung & Betrieb)](#deutsch-entwicklung-und-betrieb)

</div>

---

> [!IMPORTANT]
> **Scope & Safety:** The linked original notice always prevails. No tool submits a bid, sends a form, or returns an automated bid recommendation. This repository contains the React/Vite website, Vercel Functions, public tender proxy, WebMCP layer, and zero-dependency CLI. The private scraper, database, and authenticated customer app live in a separate private repository.

## Three Agent-Native Surfaces

| Surface | Built For | Entry Point |
| :--- | :--- | :--- |
| **Browser + WebMCP** | Human and agent collaborating on one live Go/No-Go shortlist | `document.modelContext` (11 tools, see [WEBMCP.md](WEBMCP.md)) |
| **MCP + REST + Markdown** | Headless AI agents, IDE integrations, and automated pipelines | `/mcp` ([MCP repo](https://github.com/shufflethis/ausschreibungsagenten-mcp)), [OpenAPI](https://www.ausschreibungsagenten.de/openapi.json), [llms.txt](https://www.ausschreibungsagenten.de/llms.txt), [RFC 9727 Catalog](https://www.ausschreibungsagenten.de/.well-known/api-catalog) |
| **Zero-Dependency CLI** | Instant terminal queries and shell scripts | `npx ausschreibungsagenten suche Fassade --limit 3` |

---

## Shared Human + Agent Go/No-Go Board (WebMCP)

<p align="center">
  <img src="docs/github/webmcp-board.jpg" alt="Shared Human + Agent Workspace via WebMCP: AI agent invokes search_tenders, shortlist_tender, and list_shortlist over document.modelContext while human overrides on the Go/No-Go board sync back live" width="100%" />
</p>

Finding public tenders is easy. Making the Go/No-Go call is hard: the agent can read a dozen notices and check EU thresholds, CPV divisions, deadlines, and award criteria in seconds, while only the human knows crew availability, buyer reliability, and bid appetite.

With **WebMCP**, state-changing tool calls visibly update the page and read-only tools return that exact visible state. When a human clicks **No-Go** on a card and adds a reason, the agent sees that decision on its next `list_shortlist` call. The board follows the browser language (German or English).

<details>
<summary><strong>All 11 registered WebMCP tools (click to expand)</strong></summary>

| Tool | Effect on Page / Return Value |
| :--- | :--- |
| `search_tenders` | Sets query, country, performance region, trade (`vertical`), minimum score, and limit; reloads the visible result list |
| `list_visible_tenders` | Returns the tenders currently displayed on screen |
| `open_tender` | Opens the detail view for a specific notice |
| `source_status` | Reports all 18 connected sources and their last successful poll |
| `prefill_pilot_profile` | Prefills the pilot request form; **never submits it** |
| `shortlist_tender` | Adds a tender to the shared Go/No-Go board with computed fit reasons |
| `explain_fit` | Returns weighted pro/con reasons without modifying the board |
| `set_decision` | Records a user-made Go/No-Go decision with their reasoning |
| `remove_from_shortlist` | Removes a tender from the board |
| `list_shortlist` | Reads the current board state, including manual human overrides |
| `check_eu_threshold` | Checks a contract value against the 2026/2027 EU procurement thresholds |

Full specification, design rationale, and Chrome 149+ / ChatGPT desktop testing guide: **[WEBMCP.md](WEBMCP.md)**.

</details>

---

## Architecture & 18 Live Sources

<p align="center">
  <img src="docs/github/architecture-flow.jpg" alt="Agent-Native Architecture: 18 Live Sources (EU TED API v3, DE Bund and 12 Portals, UK Find a Tender, US SAM.gov) flowing through ausschreibungsagenten.de Public Proxy and Edge Layer on Vercel into Browser WebMCP, API/MCP, and Terminal CLI" width="100%" />
</p>

### Connected Procurement Sources

Live status is always readable at [`/api/source-status`](https://www.ausschreibungsagenten.de/api/source-status) and [`/status`](https://www.ausschreibungsagenten.de/status):

- **Official APIs (6):** EU TED (`api.ted.europa.eu`), DE `service.bund.de`, DE Datenservice Öffentlicher Einkauf (`oeffentlichevergabe.de`), UK Find a Tender, UK Contracts Finder, US `SAM.gov`
- **Portal Connectors (12):** DTVP, RIB, and ten German state and regional portals (Bayern, NRW, Baden-Württemberg, Vergabeportal BW, Bremen, Sachsen, Mecklenburg-Vorpommern, Hessen, Rheinland-Pfalz, Metropolregion Rhein-Neckar)

### Repository Map

| Path | Responsibility |
| :--- | :--- |
| `src/lib/webmcp.js` | WebMCP registration adapter: feature detection, `registerTool`, `AbortSignal` cleanup |
| `src/lib/vergabe.js` | Pure procurement logic: EU thresholds, CPV divisions, deadlines, weighted fit reasons (no DOM, no network) |
| `src/lib/merkliste.js` | Shared Go/No-Go board persistence in `localStorage` |
| `src/lib/sprache.js`, `src/lib/tafelTexte.js` | Browser-language switching (German / English) for the shared board |
| `src/pages/LandingPage.jsx` | Search workspace, debounced query state, and visible Go/No-Go board |
| `src/pages/landing/webmcpWerkzeuge.js` | The 11 WebMCP tool definitions and registration |
| `src/pages/landing/Abschnitte.jsx`, `daten.js` | Landing page sections below the workspace |
| `api/` | Vercel Functions: public tender proxy, contact, pilot lead, agent Markdown view, 404 negotiation |
| `cli/` | Standalone zero-dependency npm package (`ausschreibungsagenten`) |
| `docs/` | Working documents, submission dossiers, and GitHub visual assets (`docs/github/`) |

---

## Quick Start

### Local Website & Tests

```bash
npm install
npm run dev      # http://localhost:5180
npm test         # Vitest suite (including WebMCP & CLI tests)
npm run build    # client + SSR + prerender + sitemap + prerender gate
```

To inspect the live WebMCP tools, open the dev server or [www.ausschreibungsagenten.de](https://www.ausschreibungsagenten.de) in **Chrome 149+** with `chrome://flags/#enable-webmcp-testing` enabled, or in the ChatGPT desktop app's in-app browser.

### CLI (Zero Dependencies)

```bash
npx ausschreibungsagenten laender
npx ausschreibungsagenten suche Fassade --limit 3
node cli/bin.js suche Fassade --limit 3   # local run
```

The MCP server is also listed on Smithery as `@agentifizierung/ausschreibungsagenten` (external endpoint pointing to `https://api.ausschreibungsagenten.de/mcp`).

---

## A Note on Language

Code comments and the operating handbook below are written in German, the working language of this codebase, because comments carry the reasoning behind engineering decisions. Public-facing agent surfaces ([WEBMCP.md](WEBMCP.md), tool schemas, agent responses, and this top section) are maintained in English.

---

# Deutsch: Entwicklung und Betrieb

Website und öffentliche Vorschau von **[ausschreibungsagenten.de](https://www.ausschreibungsagenten.de)** (Suche nach öffentlichen Ausschreibungen aus 18 Quellen in Deutschland, der EU, Großbritannien und von US-Bundesbehörden über SAM.gov). Die internationale Schwestermarke ist **[tender-agents.com](https://www.tender-agents.com)**.

## Such-Workspace & gespeicherte Suchen

Das Einstiegsformular sucht nach Leistung, Gewerk und Ausführungsort ohne impliziten Mindest-Score. Ergebnisse lassen sich seitenweise laden. Entscheidungskarten nutzen Bekanntmachungsauszüge und explizite Nutzerkriterien; fehlende Angaben bleiben als unbekannt markiert.

Bis zu acht Suchen lassen sich lokal im Browser speichern. Beim Öffnen der Seite oder Aktualisieren vergleicht jede Suche die ersten 25 Treffer mit bis zu 25 zuvor beobachteten IDs anhand echter Fristwerte und Dokument-Fingerprints (nicht über Poll-Zeitstempel). Diese Browser-Funktion versendet keine Hintergrund-E-Mails; der authentifizierte E-Mail-Digest ist ein getrennter Workflow im Backend.

## Architektur & Proxy

Dieses Repository enthält **nicht** den Tender-Scraper und nicht die AgentLeads-Datenbank. Es enthält die React/Vite-Website, die Vercel Functions für Kontakt- und Pilotanfragen sowie den öffentlichen Tender-Proxy `api/tenders-public.js`.

```text
Browser / Agent
  -> ausschreibungsagenten.de (Vercel)
  -> /api/tenders-public
  -> ${AGENTLEADS_API_BASE}/api/public/tenders
  -> Privates AgentLeads-Backend (FastAPI + PostgreSQL)
```

`AGENTLEADS_API_BASE` und alle Tokens/Secrets dürfen niemals in Git eingecheckt werden.

Der Kundenlogin startet unter `/login` und navigiert per direktem Browser-POST auf die eindeutige App-Origin aus `VITE_APP_BASE_URL` (empfohlen `https://app.ausschreibungsagenten.de`). Bestätigung, Session, Konto und Abrechnung bleiben vollständig auf dieser Origin; `/konto` und `/abrechnung` leiten in den geschützten Appbereich weiter.

<details>
<summary><strong>Betriebs-Details: Privates Backend, Deployment, CLI, 404-Rewrite & Schutzregeln</strong></summary>

### Privates AgentLeads-Backend

Zugangsdaten, Host-Adresse und interne Pfade stehen ausschließlich im internen Backend-Runbook, nicht in diesem öffentlichen Repository:

| Bestandteil | Wert |
| :--- | :--- |
| Host | `<BACKEND_HOST>` (siehe internes Runbook) |
| Docker-Container | `agentleads` |
| Portbindung | `127.0.0.1:8767 -> 8000/tcp` (nur hinter Reverse Proxy) |
| Anwendung | FastAPI, PostgreSQL, SQLAlchemy, Jinja2/HTMX |

Das Backend aggregiert öffentliche Bekanntmachungen aus 18 Live-Quellen für kuratierte Verticals (Fenster/Fassade/Glas/Metallbau, Architektur/Planung sowie Marketing/Digital) und Bauleistungen über CPV-Abteilung 45. Der Quellen-Relevance-Score klassifiziert den Index; der getrennte Firmen-Fit bewertet CPV, Begriffe, Ausschlüsse, Leistungsort, Auftragswert und Frist erklärbar je Komponente.

### Betrieb prüfen

Nach Anmeldung auf dem Backend-Host:

```bash
docker ps --filter name=agentleads
docker inspect --format '{{json .State.Health}}' agentleads | jq .
docker logs --tail 200 agentleads
```

Zusätzlich prüfen: letzten erfolgreichen TED-/Bund-Poll in den Container-Logs, jüngstes Veröffentlichungsdatum in der DB, `AGENTLEADS_API_BASE` in Vercel sowie `/api/tenders-public`.

### Deployment (Vercel)

Änderungen am Scraper oder Poll-Zeitplan gehören ausschließlich ins private Backend-Repo; Änderungen an Darstellung, WebMCP oder Proxy gehören hierher.

Erforderliche Vercel-Konfiguration:

- `VITE_APP_BASE_URL=https://app.ausschreibungsagenten.de` (öffentlich, kein Secret)
- `AGENTLEADS_API_BASE` (serverseitige Variable für die Vercel Functions)

Lokale Abnahme vor jedem Release:

```bash
npm test
npm run build
npm audit --audit-level=high
```

### CLI-Paket unter `cli/`

`cli/` ist ein eigenes npm-Paket (`ausschreibungsagenten`, MIT, npm-Account `agentification`). Es liest ausschließlich öffentliche, anonyme Endpunkte ohne externe Abhängigkeiten.

```bash
cd cli && npm version patch && npm publish
```

Tests laufen in `cli/cli.test.js` über `npm test` mit. Einstiegspunkt ist `cli/bin.js`; `cli/index.js` ist ein reines Modul und darf nie selbst über Dateinamen prüfen, ob es als Programm gestartet wurde (npm-Symlink-Falle).

### 404-Seite und Auffang-Rewrite

Der letzte Eintrag unter `rewrites` in `vercel.json` leitet unbekannte Pfade (außer `/api/...`, die über `api/[...path].js` mit `application/problem+json` antworten) an `api/not-found.js`. Dort wird immer HTTP 404 mit Content-Negotiation geliefert: Markdown mit Linkliste für Agenten (`Accept: text/markdown`, `?mode=agent` oder bekannter Bot-User-Agent), sonst HTML.

- `public/404.html` gibt es nicht mehr; `scripts/prerender.mjs` erzeugt `dist/404.html` aus der Konstante in `api/not-found.js`.
- Neue Routen benötigen eine eigene Datei in `dist` (`check-prerender` erzwingt das), sonst liefert der Auffang-Rewrite 404 statt der Startseite.

### Partnerprogramm und Tender-Suche: vor Änderungen lesen

- **`/partner`** nennt 20 % netto wiederkehrend, 60 Tage Zuordnung, 30 Tage Sperrfrist. Diese Zahlen stehen identisch in Numok und in der Meta-Beschreibung der Route in `src/routes.js` - bei Änderungen immer alle drei Stellen synchron halten.
- **Die Tender-Suche auf der Landingpage ist entprellt (350 ms, `src/pages/LandingPage.jsx`).** Ohne Entprellung löst jeder Tastendruck Requests aus; da das Backend bis zu fünf KI-Kurzfassungen je Aufruf erzeugt, führt ein einzelnes Wort sonst zu 30 bis 50 Modellaufrufen und ins Ratelimit (`abort()` stoppt nur den Browser, nicht die Vercel Function und nicht das Backend).

Preise werden auf der Website als Orientierung angezeigt. Ein Checkout wird erst nach vollständiger Stripe-Live-Konfiguration und Webhook-Abnahme freigeschaltet.

</details>

---

## Contact / Kontakt

- **Website:** [ausschreibungsagenten.de](https://www.ausschreibungsagenten.de) · [tender-agents.com](https://www.tender-agents.com)
- **E-Mail:** [hi@ausschreibungsagenten.de](mailto:hi@ausschreibungsagenten.de)
- **YouTube:** [@ausschreibungsagenten](https://www.youtube.com/@ausschreibungsagenten)
- **X:** [@wuebbe](https://x.com/wuebbe) · **LinkedIn:** [wuebbe](https://www.linkedin.com/in/wuebbe/)

Betrieben von **yawusa UG (haftungsbeschränkt)**, Berlin ·
[Impressum](https://www.ausschreibungsagenten.de/impressum) ·
[Datenschutz](https://www.ausschreibungsagenten.de/datenschutz)

**License:** MIT, see [LICENSE](LICENSE). The license covers the contents of this repository; service usage is governed by the [Terms of Service](https://www.ausschreibungsagenten.de/agb).
