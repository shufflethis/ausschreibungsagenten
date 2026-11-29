// Bricht den Build ab, wenn eine Route ohne sichtbaren Text ausgeliefert
// wuerde. Genau dieser Zustand war der Ausgangspunkt: alle Routen lieferten
// dasselbe leere Geruest von 6.392 Byte.
//
// Seit jede Seite ihre Meta-Daten aus dem Manifest bezieht, verlangt die
// Pruefung zusaetzlich einen eindeutigen Titel und eine Description je
// Route. Doppelte Titel bedeuten in aller Regel: auf einer Seite fehlt
// der Seo-Aufruf.
import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const wurzel = join(dirname(fileURLToPath(import.meta.url)), '..')
const { indexableRoutes, prerenderRoutes, routes } = await import(join(wurzel, 'src', 'routes.js'))

const MINDEST_TEXTLAENGE = 500
const fehler = []
const gesehenerTitel = new Map()
const eingehendeLinks = new Map(indexableRoutes.map((r) => [r.path, 0]))

function sichtbarerText(html) {
    const rumpf = html.split('<body')[1] ?? ''
    return rumpf
        .replace(/<script[\s\S]*?<\/script>/g, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
}

for (const route of prerenderRoutes) {
    const pfad = join(wurzel, 'dist', route.path === '/' ? '' : route.path, 'index.html')
    let inhalt
    try {
        inhalt = await readFile(pfad, 'utf8')
    } catch {
        fehler.push(`${route.path}: Datei fehlt (${pfad})`)
        continue
    }

    const titel = inhalt.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.trim()
    if (!titel) {
        fehler.push(`${route.path}: kein <title>`)
    } else if (gesehenerTitel.has(titel)) {
        fehler.push(`${route.path}: gleicher <title> wie ${gesehenerTitel.get(titel)}`)
    } else {
        gesehenerTitel.set(titel, route.path)
    }

    if (!/<meta name="description"/.test(inhalt)) {
        fehler.push(`${route.path}: keine Description`)
    }

    if (!/<h1\b/.test(inhalt)) {
        fehler.push(`${route.path}: keine <h1>-Ueberschrift`)
    }

    // Google meldet ein uploadDate ohne Uhrzeit und Zeitzone als ungueltig
    // (Search Console, 18.08.2026).
    for (const [, wert] of inhalt.matchAll(/"uploadDate":"([^"]*)"/g)) {
        if (!/T\d{2}:\d{2}(:\d{2})?(Z|[+-]\d{2}:\d{2})$/.test(wert)) {
            fehler.push(`${route.path}: uploadDate "${wert}" ohne Uhrzeit mit Zeitzone`)
        }
    }

    const text = sichtbarerText(inhalt)
    if (text.length < MINDEST_TEXTLAENGE) {
        fehler.push(
            `${route.path}: nur ${text.length} Zeichen sichtbarer Text (mindestens ${MINDEST_TEXTLAENGE})`,
        )
    }

    if (/\*\*[^*]+\*\*/.test(text) || /`[^`\s]+`/.test(text) || /\[[^\]]+\]\(\/[^)\s]+\)/.test(text)) {
        fehler.push(`${route.path}: rohes Markdown im sichtbaren HTML gefunden`)
    }

    // Interne Verlinkung aus dem Hauptinhalt (<main>) zaehlen, damit keine
    // indexierbare Seite als verwaiste Orphan Page ausgeliefert wird.
    const haupt = inhalt.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? ''
    const gesehenAufSeite = new Set()
    for (const [, ziel] of haupt.matchAll(/href="(\/[^"#?]*)"/g)) {
        if (ziel !== route.path && eingehendeLinks.has(ziel) && !gesehenAufSeite.has(ziel)) {
            gesehenAufSeite.add(ziel)
            eingehendeLinks.set(ziel, eingehendeLinks.get(ziel) + 1)
        }
    }
}

for (const [pfad, anzahl] of eingehendeLinks) {
    if (anzahl === 0) {
        fehler.push(`${pfad}: keine eingehenden internen Links aus <main> anderer Seiten (Orphan Page)`)
    }
    const route = indexableRoutes.find((r) => r.path === pfad)
    if (route?.article && anzahl < 3) {
        fehler.push(`${pfad}: Artikel-Seite hat nur ${anzahl} eingehende Links aus <main> anderer Seiten (mindestens 3)`)
    }
}

// Nicht vorgerenderte Routen brauchen eine eigene Datei mit leerem
// Wurzelelement. Fehlt sie, greift der Auffang-Rewrite aus der vercel.json
// und liefert die Startseite aus - der Browser hydriert dann die Startseite
// gegen Login oder Konto. Ist das Wurzelelement dagegen gefuellt, wuerde
// dieselbe Verwechslung auf dieser Route entstehen.
for (const route of routes.filter((r) => !r.prerender)) {
    const pfad = join(wurzel, 'dist', route.path, 'index.html')
    let inhalt
    try {
        inhalt = await readFile(pfad, 'utf8')
    } catch {
        fehler.push(`${route.path}: Geruest-Datei fehlt (${pfad}) - Auffang-Rewrite wuerde die Startseite ausliefern`)
        continue
    }
    if (!/<div id="root"><\/div>/.test(inhalt)) {
        fehler.push(`${route.path}: Wurzelelement ist nicht leer, obwohl die Route nicht vorgerendert wird`)
    }
}

if (fehler.length) {
    console.error('Prerender-Pruefung fehlgeschlagen:')
    for (const zeile of fehler) console.error(`  - ${zeile}`)
    process.exit(1)
}

console.log(`Prerender-Pruefung bestanden: ${prerenderRoutes.length} Routen mit Inhalt, ${routes.length - prerenderRoutes.length} Geruest-Seiten.`)
