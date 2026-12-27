// Zentrale Reverse-Silo-Konfiguration fuer kontextuelle Aufwaerts- und
// Geschwister-Verlinkung innerhalb von <main>.
//
// Bewusst reines JavaScript ohne JSX, damit sowohl React-Komponenten als auch
// Tests und Build-Pruefungen dieselbe Quelle nutzen koennen.
// Alle Pfade folgen dem cleanUrls-Schema aus src/routes.js (kein Trailing-Slash
// ausser "/"). Aktuell einsprachig de-DE; das Feld `locale` trennt spaetere
// Sprachvarianten strikt.
import { routeByPath } from '../routes'

export const STANDARD_LOCALE = 'de'

export const TIER_1_HUBS = {
    '/': {
        path: '/',
        locale: 'de',
        kicker: 'Startseite · Live-Suche',
        anchor: 'Live-Ausschreibungssuche über 18 Quellen',
        beschreibung:
            'Öffentliche Bekanntmachungen nach Gewerk, CPV-Code und Region direkt im Browser prüfen.',
    },
    '/preise': {
        path: '/preise',
        locale: 'de',
        kicker: 'Tarife & Pilotphase (0 €)',
        anchor: 'Preise, API-Limits & kostenfreie Pilotphase',
        beschreibung:
            'Alle Stufen von Free API-Key bis Pro (149 €/Monat) und Agent (499 €/Monat) transparent im Überblick.',
    },
    '/entwickler': {
        path: '/entwickler',
        locale: 'de',
        kicker: 'Entwickler & Agenten',
        anchor: 'Ausschreibungsagenten API (REST, MCP & A2A)',
        beschreibung:
            'Öffentliche Schnittstellen, Free API-Key, CLI und Agent Card für eigene Workflows.',
    },
    '/beste-software-automatische-ausschreibungssuche': {
        path: '/beste-software-automatische-ausschreibungssuche',
        locale: 'de',
        kicker: 'Kauf- & Software-Vergleich',
        anchor: 'Beste Software für automatische Ausschreibungssuche',
        beschreibung:
            'DTAD, Vergabepilot, Vergabe24, ibau, TED und Ausschreibungsagenten.de nach Use Case eingeordnet.',
    },
    '/ausschreibungssuche-automatisieren': {
        path: '/ausschreibungssuche-automatisieren',
        locale: 'de',
        kicker: 'Kategorie-Leitfaden',
        anchor: 'Ausschreibungssuche automatisieren',
        beschreibung:
            'Vom CPV-Profil über Ausschlusswörter bis zum täglichen Digest aus 18 Live-Quellen.',
    },
    '/bauauftraege-finden': {
        path: '/bauauftraege-finden',
        locale: 'de',
        kicker: 'Kategorie-Hub Bau',
        anchor: 'Bauaufträge nach Gewerk & Region finden',
        beschreibung:
            'Hochbau, Tiefbau, Fassade, Elektro & SHK über CPV-Abteilung 45 und Leistungsort filtern.',
    },
    '/foerder-und-auftrags-planer': {
        path: '/foerder-und-auftrags-planer',
        locale: 'de',
        kicker: 'Interaktiver 2027-Fahrplan',
        anchor: 'Auftrags- & Förder-Planer 2027',
        beschreibung:
            'Live-Ausschreibungen, aktive Fördertöpfe je Bundesland, Hardware-AfA und .ics-Fristenkalender.',
    },
}

export const VERGLEICHS_HUBS = {
    '/dtad-alternative': {
        path: '/dtad-alternative',
        locale: 'de',
        anchor: 'DTAD Alternative im Detailvergleich',
        beschreibung: 'Offene Tarife ab 149 €/Monat, 18 belegte Quellen und REST/MCP statt Vertriebspreisliste.',
    },
    '/vergabe24-alternative': {
        path: '/vergabe24-alternative',
        locale: 'de',
        anchor: 'Vergabe24 Alternative im Detailvergleich',
        beschreibung: 'Erklärbares CPV-Matching, GAEB-Viewer und offener Quellenstatus ohne Blackbox.',
    },
    '/ibau-alternative': {
        path: '/ibau-alternative',
        locale: 'de',
        anchor: 'ibau Alternative für öffentliche Bauaufträge',
        beschreibung: 'CPV-Abteilung 45, Fachlose, kostenloser GAEB-Viewer und offene Konditionen.',
    },
    '/vergabepilot-alternative': {
        path: '/vergabepilot-alternative',
        locale: 'de',
        anchor: 'Vergabepilot Alternative im Detailvergleich',
        beschreibung: 'Nachvollziehbare CPV- und Ausschlussregeln statt reinem Ähnlichkeits-Score.',
    },
    '/vergabefix-alternative': {
        path: '/vergabefix-alternative',
        locale: 'de',
        anchor: 'Vergabefix Alternative im Detailvergleich',
        beschreibung: '18 namentlich belegte Quellen mit Abrufzeitpunkt und Einzelbegründung je Treffer.',
    },
    '/tenderflow-alternative': {
        path: '/tenderflow-alternative',
        locale: 'de',
        anchor: 'Tenderflow Alternative im Detailvergleich',
        beschreibung: 'Go/No-Go-Gründe und EU-Hosting ohne pauschale Prozentversprechen.',
    },
}

// Stufen-Zuordnung aller 45 indexierbaren Seiten:
// Tier 1 = Money Pages & Haupt-Hubs
// Tier 2 = Supporting Hubs (Vergleiche, Guides, Studien, Deals, FAQ, Tools, Methodik)
// Tier 3 = Detail-, Branchen-, Bundesland- & Fachthemen-Seiten
export const SEITEN_TIER_KONFIG = {
    // --- Tier 1 (Startseite rendert keine Uplink-Sektion) ---
    '/': { tier: 1, locale: 'de', excludeSection: true },
    '/preise': {
        tier: 1,
        locale: 'de',
        primary: '/',
        pillars: ['/beste-software-automatische-ausschreibungssuche', '/ausschreibungssuche-automatisieren', '/entwickler'],
    },
    '/entwickler': {
        tier: 1,
        locale: 'de',
        primary: '/preise',
        pillars: ['/', '/ausschreibungssuche-automatisieren', '/beste-software-automatische-ausschreibungssuche'],
    },
    '/beste-software-automatische-ausschreibungssuche': {
        tier: 1,
        locale: 'de',
        primary: '/preise',
        pillars: ['/', '/ausschreibungssuche-automatisieren', '/entwickler'],
    },
    '/ausschreibungssuche-automatisieren': {
        tier: 1,
        locale: 'de',
        primary: '/preise',
        pillars: ['/', '/beste-software-automatische-ausschreibungssuche', '/bauauftraege-finden'],
    },
    '/bauauftraege-finden': {
        tier: 1,
        locale: 'de',
        primary: '/preise',
        pillars: ['/', '/ausschreibungssuche-automatisieren', '/foerder-und-auftrags-planer'],
    },
    '/foerder-und-auftrags-planer': {
        tier: 1,
        locale: 'de',
        primary: '/preise',
        pillars: ['/', '/ausschreibungssuche-automatisieren', '/bauauftraege-finden'],
    },

    // --- Tier 2: Vergleichsseiten (inkl. 3 Geschwister-Vergleiche Tier 2 <-> Tier 2) ---
    '/dtad-alternative': {
        tier: 2,
        locale: 'de',
        primary: '/beste-software-automatische-ausschreibungssuche',
        pillars: ['/preise', '/ausschreibungssuche-automatisieren', '/entwickler'],
        siblings: ['/vergabe24-alternative', '/vergabepilot-alternative', '/ibau-alternative'],
    },
    '/vergabe24-alternative': {
        tier: 2,
        locale: 'de',
        primary: '/beste-software-automatische-ausschreibungssuche',
        pillars: ['/preise', '/ausschreibungssuche-automatisieren', '/'],
        siblings: ['/dtad-alternative', '/ibau-alternative', '/vergabefix-alternative'],
    },
    '/ibau-alternative': {
        tier: 2,
        locale: 'de',
        primary: '/bauauftraege-finden',
        pillars: ['/beste-software-automatische-ausschreibungssuche', '/preise', '/ausschreibungssuche-automatisieren'],
        siblings: ['/dtad-alternative', '/vergabe24-alternative', '/vergabefix-alternative'],
    },
    '/vergabepilot-alternative': {
        tier: 2,
        locale: 'de',
        primary: '/beste-software-automatische-ausschreibungssuche',
        pillars: ['/preise', '/ausschreibungssuche-automatisieren', '/'],
        siblings: ['/dtad-alternative', '/vergabefix-alternative', '/tenderflow-alternative'],
    },
    '/vergabefix-alternative': {
        tier: 2,
        locale: 'de',
        primary: '/beste-software-automatische-ausschreibungssuche',
        pillars: ['/preise', '/ausschreibungssuche-automatisieren', '/'],
        siblings: ['/vergabepilot-alternative', '/tenderflow-alternative', '/vergabe24-alternative'],
    },
    '/tenderflow-alternative': {
        tier: 2,
        locale: 'de',
        primary: '/beste-software-automatische-ausschreibungssuche',
        pillars: ['/preise', '/ausschreibungssuche-automatisieren', '/entwickler'],
        siblings: ['/vergabepilot-alternative', '/vergabefix-alternative', '/dtad-alternative'],
    },

    // --- Tier 2: Guides, Studien, FAQ, Methodik, Tools, Deals & Vertrauen ---
    '/faq': {
        tier: 2,
        locale: 'de',
        primary: '/preise',
        pillars: ['/', '/ausschreibungssuche-automatisieren', '/beste-software-automatische-ausschreibungssuche'],
    },
    '/ki-angebot-ausschreibung': {
        tier: 2,
        locale: 'de',
        primary: '/ausschreibungssuche-automatisieren',
        pillars: ['/preise', '/beste-software-automatische-ausschreibungssuche', '/entwickler'],
    },
    '/semantische-suche-ausschreibungen': {
        tier: 2,
        locale: 'de',
        primary: '/ausschreibungssuche-automatisieren',
        pillars: ['/beste-software-automatische-ausschreibungssuche', '/preise', '/'],
    },
    '/zahlen': {
        tier: 2,
        locale: 'de',
        primary: '/ausschreibungssuche-automatisieren',
        pillars: ['/bauauftraege-finden', '/beste-software-automatische-ausschreibungssuche', '/preise'],
    },
    '/status': {
        tier: 2,
        locale: 'de',
        primary: '/',
        pillars: ['/ausschreibungssuche-automatisieren', '/entwickler', '/preise'],
    },
    '/ki-foerderung-unternehmen': {
        tier: 2,
        locale: 'de',
        primary: '/foerder-und-auftrags-planer',
        pillars: ['/preise', '/ausschreibungssuche-automatisieren', '/'],
    },
    '/foerdermittel-kalender-2027': {
        tier: 2,
        locale: 'de',
        primary: '/foerder-und-auftrags-planer',
        pillars: ['/preise', '/ausschreibungssuche-automatisieren', '/'],
    },
    '/partner': {
        tier: 2,
        locale: 'de',
        primary: '/preise',
        pillars: ['/', '/entwickler', '/beste-software-automatische-ausschreibungssuche'],
    },
    '/ueber-uns': {
        tier: 2,
        locale: 'de',
        primary: '/preise',
        pillars: ['/', '/ausschreibungssuche-automatisieren', '/entwickler'],
    },
    '/gaeb-viewer': {
        tier: 2,
        locale: 'de',
        primary: '/bauauftraege-finden',
        pillars: ['/preise', '/ausschreibungssuche-automatisieren', '/'],
    },
    '/cpv-code-suche': {
        tier: 2,
        locale: 'de',
        primary: '/',
        pillars: ['/ausschreibungssuche-automatisieren', '/bauauftraege-finden', '/preise'],
    },
    '/eu-schwellenwerte': {
        tier: 2,
        locale: 'de',
        primary: '/ausschreibungssuche-automatisieren',
        pillars: ['/bauauftraege-finden', '/foerder-und-auftrags-planer', '/preise'],
    },

    // --- Tier 3: Branchen-Detailseiten ---
    '/ausschreibungen-it': {
        tier: 3,
        locale: 'de',
        primary: '/entwickler',
        pillars: ['/ausschreibungssuche-automatisieren', '/preise', '/beste-software-automatische-ausschreibungssuche'],
    },
    '/ausschreibungen-architektur': {
        tier: 3,
        locale: 'de',
        primary: '/bauauftraege-finden',
        pillars: ['/ausschreibungssuche-automatisieren', '/preise', '/'],
    },
    '/ausschreibungen-marketing': {
        tier: 3,
        locale: 'de',
        primary: '/ausschreibungssuche-automatisieren',
        pillars: ['/preise', '/beste-software-automatische-ausschreibungssuche', '/'],
    },
    '/ausschreibungen-elektro-shk': {
        tier: 3,
        locale: 'de',
        primary: '/bauauftraege-finden',
        pillars: ['/preise', '/ausschreibungssuche-automatisieren', '/foerder-und-auftrags-planer'],
    },

    // --- Tier 3: Bundesland-Detailseiten ---
    '/ausschreibungen-nrw': {
        tier: 3,
        locale: 'de',
        primary: '/ausschreibungssuche-automatisieren',
        pillars: ['/bauauftraege-finden', '/foerder-und-auftrags-planer', '/preise'],
    },
    '/ausschreibungen-bayern': {
        tier: 3,
        locale: 'de',
        primary: '/ausschreibungssuche-automatisieren',
        pillars: ['/bauauftraege-finden', '/foerder-und-auftrags-planer', '/preise'],
    },
    '/ausschreibungen-berlin': {
        tier: 3,
        locale: 'de',
        primary: '/ausschreibungssuche-automatisieren',
        pillars: ['/bauauftraege-finden', '/foerder-und-auftrags-planer', '/preise'],
    },
    '/ausschreibungen-hessen': {
        tier: 3,
        locale: 'de',
        primary: '/ausschreibungssuche-automatisieren',
        pillars: ['/bauauftraege-finden', '/foerder-und-auftrags-planer', '/preise'],
    },
    '/ausschreibungen-baden-wuerttemberg': {
        tier: 3,
        locale: 'de',
        primary: '/ausschreibungssuche-automatisieren',
        pillars: ['/bauauftraege-finden', '/foerder-und-auftrags-planer', '/preise'],
    },
    '/ausschreibungen-niedersachsen': {
        tier: 3,
        locale: 'de',
        primary: '/foerder-und-auftrags-planer',
        pillars: ['/bauauftraege-finden', '/ausschreibungssuche-automatisieren', '/preise'],
    },
    '/ausschreibungen-hamburg': {
        tier: 3,
        locale: 'de',
        primary: '/foerder-und-auftrags-planer',
        pillars: ['/bauauftraege-finden', '/ausschreibungssuche-automatisieren', '/preise'],
    },
    '/ausschreibungen-brandenburg': {
        tier: 3,
        locale: 'de',
        primary: '/foerder-und-auftrags-planer',
        pillars: ['/bauauftraege-finden', '/ausschreibungssuche-automatisieren', '/preise'],
    },
    '/ausschreibungen-sachsen': {
        tier: 3,
        locale: 'de',
        primary: '/foerder-und-auftrags-planer',
        pillars: ['/bauauftraege-finden', '/ausschreibungssuche-automatisieren', '/preise'],
    },
    '/ausschreibungen-schleswig-holstein': {
        tier: 3,
        locale: 'de',
        primary: '/foerder-und-auftrags-planer',
        pillars: ['/bauauftraege-finden', '/ausschreibungssuche-automatisieren', '/preise'],
    },
    '/ausschreibungen-saarland': {
        tier: 3,
        locale: 'de',
        primary: '/foerder-und-auftrags-planer',
        pillars: ['/bauauftraege-finden', '/ausschreibungssuche-automatisieren', '/preise'],
    },

    // --- Tier 3: Fachthemen- & Einzel-Detailseiten ---
    '/foerderung-ki-hardware-investitionsbooster': {
        tier: 3,
        locale: 'de',
        primary: '/foerder-und-auftrags-planer',
        pillars: ['/preise', '/ausschreibungssuche-automatisieren', '/'],
    },
    '/bafa-foerderung-2027': {
        tier: 3,
        locale: 'de',
        primary: '/foerder-und-auftrags-planer',
        pillars: ['/preise', '/ausschreibungssuche-automatisieren', '/'],
    },
    '/evb-it-vertrag': {
        tier: 3,
        locale: 'de',
        primary: '/entwickler',
        pillars: ['/ausschreibungssuche-automatisieren', '/preise', '/beste-software-automatische-ausschreibungssuche'],
    },
    '/praequalifizierung-pq-vob-vol': {
        tier: 3,
        locale: 'de',
        primary: '/bauauftraege-finden',
        pillars: ['/ausschreibungssuche-automatisieren', '/preise', '/foerder-und-auftrags-planer'],
    },
    '/brandkit': {
        tier: 3,
        locale: 'de',
        primary: '/',
        pillars: ['/preise', '/entwickler', '/ausschreibungssuche-automatisieren'],
    },
}

// Normalisiert Pfade gemaess cleanUrls (kein Trailing-Slash ausser "/").
export function normalizePath(rawPath) {
    if (!rawPath || typeof rawPath !== 'string') return '/'
    const ohneQueryUndHash = rawPath.split('#')[0].split('?')[0].trim()
    if (!ohneQueryUndHash || ohneQueryUndHash === '/') return '/'
    const mitSlash = ohneQueryUndHash.startsWith('/') ? ohneQueryUndHash : `/${ohneQueryUndHash}`
    return mitSlash.replace(/\/+$/, '') || '/'
}

// Liefert die gefilterte Reverse-Silo-Linkstruktur fuer eine Seite oder null,
// wenn die Route ausgeschlossen ist (Startseite, Rechtsseiten, noindex, 404).
// Schliesst currentPath immer aus (0 Self-Links) und trennt Locales strikt.
export function tierUplinksFuer(rawPath) {
    const currentPath = normalizePath(rawPath)
    if (currentPath === '/') return null

    const route = routeByPath(currentPath)
    if (!route || !route.index) return null

    const konfig = SEITEN_TIER_KONFIG[currentPath]
    if (!konfig || konfig.excludeSection) return null

    const locale = konfig.locale ?? STANDARD_LOCALE
    const gesehen = new Set([currentPath])

    const eintragHolen = (pfad, katalog) => {
        const sauber = normalizePath(pfad)
        if (gesehen.has(sauber)) return null
        const eintrag = katalog[sauber]
        if (!eintrag || (eintrag.locale ?? STANDARD_LOCALE) !== locale) return null
        const zielRoute = routeByPath(sauber)
        if (!zielRoute || !zielRoute.index) return null
        gesehen.add(sauber)
        return eintrag
    }

    const primary = konfig.primary ? eintragHolen(konfig.primary, TIER_1_HUBS) : null
    const pillars = (konfig.pillars ?? [])
        .map((pfad) => eintragHolen(pfad, TIER_1_HUBS))
        .filter(Boolean)
    const siblings = (konfig.siblings ?? [])
        .map((pfad) => eintragHolen(pfad, VERGLEICHS_HUBS))
        .filter(Boolean)

    if (!primary && pillars.length === 0 && siblings.length === 0) return null

    return {
        currentPath,
        tier: konfig.tier,
        locale,
        primary,
        pillars,
        siblings,
    }
}

export function tierUplinkZielPfade(rawPath) {
    const daten = tierUplinksFuer(rawPath)
    if (!daten) return new Set()
    const ziele = new Set()
    if (daten.primary) ziele.add(daten.primary.path)
    for (const item of daten.pillars) ziele.add(item.path)
    for (const item of daten.siblings) ziele.add(item.path)
    return ziele
}
