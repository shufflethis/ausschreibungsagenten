# SEO Changelog: ausschreibungsagenten.de (2026-12-24)

Modus: pr-only (kein Push). Datenbasis: GSC 2026-11-24 bis 2026-12-21, Bing, Plausible.
Cooldown-Liste und Traffic-Drop-Alert waren in den Daten nicht enthalten.

## Änderungen
1. `src/pages/Zahlen.jsx` (/zahlen)
   - Anlass: "erfolgsquote ausschreibungen" (86 Impressionen, Position 40,5), Thema fehlte auf der Seite.
   - Neuer H2-Abschnitt mit Direktantwort, Tabelle (Angebote je Vergabe) und Rechenweg.
   - Neue FAQ-Frage, automatisch im FAQPage-Schema. Quellen-FAQ und Quellenliste ergänzt.
   - Beleg: BMWE, Vergabestatistik Gesamtjahr 2024, Abb. 1.5, 2.3, 3.3. Summen nachgerechnet
     (23.592 oberschwellig, 199.334 gesamt). Unterschwelle = Gesamt minus Oberschwelle.
2. `src/pages/Status.jsx` (/status)
   - Anlass: /status rankt für "tenderflow alternative" (175 Impressionen, Position 32,7) statt der Zielseite.
   - Kontextlinks auf Tenderflow, Vergabefix, Vergabepilot und DTAD Alternative.

## Prüfung
- `npm run build`: bestanden (49 Routen vorgerendert). `npm test`: 439 von 439 bestanden.
- Zielseiten der Kontextlinks live geprüft: HTTP 200, Canonical korrekt.

## Bewusst nicht geändert
- Startseite: am 2026-12-22 überarbeitet, Wirkung wird noch gemessen.

## Offen (außerhalb ALLOWED_PATHS)
- `src/routes.js`: `lastmod` für /zahlen und /status anheben, danach Datum in der Byline von /zahlen.
- `src/inhalte/praequalifizierungPqVobVol.js`: H2 zu "Kosten" und Begriff "Präqualifikation"
  (57 Impressionen, Position 24 bis 60).
- `src/inhalte/semantischeSucheAusschreibungen.js`: "semantische Unternehmenssuche" (50 Impressionen) abgrenzen.
- Empfehlung: `src/inhalte/**` freigeben. `src/content/**` existiert in diesem Repo nicht.
