// Abschnitte der Startseite unterhalb des Sucharbeitsplatzes. Aus
// LandingPage.jsx herausgezogen.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../../components/Icon'
import { BRANCHEN, FAQS, FEATURES, TOOLS } from './daten'

const SCHRITTE = [
    { titel: 'Finden', text: 'Leistung, Gewerk oder Region eingeben. Die Suche läuft über alle 18 angebundenen Quellen gleichzeitig.', statt: 'jedes Vergabeportal einzeln zu öffnen' },
    { titel: 'Prüfen', text: 'Die Entscheidungskarte zeigt, was passt, was dagegen spricht und welche Nachweise in der Bekanntmachung stehen.', statt: 'jede Bekanntmachung ganz zu lesen' },
    { titel: 'Dranbleiben', text: 'Suche speichern. Beim nächsten Besuch sehen Sie neue Treffer, geänderte Fristen und geänderte Unterlagen.', statt: 'Änderungen von Hand zu vergleichen' },
]

export function Prozess() {
    return (
        <section className="section workflow" id="prozess">
            <div className="container">
                <h2>So automatisieren Sie die Suche nach öffentlichen Ausschreibungen</h2>
                <p className="workflow__antwort">
                    Ausschreibungsagenten.de fragt 18 öffentliche Vergabequellen regelmäßig ab, darunter TED,
                    service.bund.de, DTVP und die Landesportale. Ein Suchprofil aus CPV-Codes, Suchbegriffen,
                    Region und Frist sortiert neue Bekanntmachungen vor. Für passende Ausschreibungen sehen Sie die
                    Gründe und die Originalquelle.
                </p>
                <ol className="workflow__steps">
                    {SCHRITTE.map((schritt) => (
                        <li key={schritt.titel}>
                            <h3>{schritt.titel}</h3>
                            <p>{schritt.text}</p>
                            <p className="workflow__statt">Statt {schritt.statt}.</p>
                        </li>
                    ))}
                </ol>
                <p className="workflow__weiter"><Link to="/ausschreibungssuche-automatisieren">Leitfaden: Automatische Ausschreibungssuche einrichten</Link></p>
            </div>
        </section>
    )
}

const EINBLICK_TABS = [
    {
        id: 'digest',
        label: 'E-Mail-Digest',
        eyebrow: 'Beispielansicht · Täglicher Pilot-Digest',
        titel: 'Jeder Treffer kommt mit nachvollziehbarer Begründung statt nackter Prozentzahl',
        hinweis: 'Der E-Mail-Digest wird im begleiteten Pilot gemeinsam mit Ihrem Suchprofil abgestimmt und danach täglich oder wöchentlich zugestellt.',
    },
    {
        id: 'gaeb',
        label: 'GAEB X83 / X84',
        eyebrow: 'Beispielansicht · Lesende GAEB-DA-XML-Analyse',
        titel: 'Leistungsverzeichnisse in Sekunden überblicken, bevor die Kalkulation Zeit investiert',
        hinweis: 'Nur lesende Strukturierung von GAEB DA XML (X83/X84) inklusive CSV-/XLSX-Export – keine automatische Bepreisung oder Angebotsabgabe.',
    },
    {
        id: 'team',
        label: 'Team-Entscheidung',
        eyebrow: 'Beispielansicht · Pilot-Dashboard & Export',
        titel: 'Go/No-Go-Status, interne Notizen und strukturierter Export an einer Stelle',
        hinweis: 'Export als versioniertes JSON, CSV oder XLSX sowie optional signierter Webhook und direkter Zugriff über MCP/REST.',
    },
]

export function ProduktEinblick() {
    const [aktiv, setAktiv] = useState('digest')
    const aktuellerTab = EINBLICK_TABS.find((tab) => tab.id === aktiv) || EINBLICK_TABS[0]

    return (
        <section className="section section--alt" id="einblick">
            <div className="container">
                <h2 className="section__title">
                    So arbeitet Ihr Ausschreibungsagent im Alltag
                </h2>
                <p className="section__subtitle">
                    Keine Blackbox-Versprechen: Sehen Sie anhand realistischer Musterdaten, wie Treffer-Digest,
                    lesende GAEB-Vorprüfung und Team-Übergabe im geschützten Pilotbereich aufgebaut sind.
                </p>

                <div className="product-preview">
                    <div className="product-preview__tabs" role="tablist" aria-label="Einblicke in den Pilotbetrieb">
                        {EINBLICK_TABS.map((tab) => (
                            <button
                                key={tab.id}
                                type="button"
                                role="tab"
                                id={`tab-${tab.id}`}
                                aria-selected={aktiv === tab.id}
                                aria-controls={`panel-${tab.id}`}
                                className={`product-preview__tab ${aktiv === tab.id ? 'is-active' : ''}`}
                                onClick={() => setAktiv(tab.id)}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    <div
                        className="product-preview__panel"
                        role="tabpanel"
                        id={`panel-${aktuellerTab.id}`}
                        aria-labelledby={`tab-${aktuellerTab.id}`}
                    >
                        <div className="product-preview__copy">
                            <span className="profile-lead__eyebrow">{aktuellerTab.eyebrow}</span>
                            <h3>{aktuellerTab.titel}</h3>
                            <p>{aktuellerTab.hinweis}</p>
                            <a href="#profil" className="btn btn--primary">Für Ihr Gewerk im Pilot testen →</a>
                        </div>

                        <div className="product-preview__stage">
                            {aktiv === 'digest' && (
                                <div className="preview-card">
                                    <div className="preview-card__top">
                                        <span className="badge badge--yes">Firmen-Fit: 3 Gründe dafür, 0 Ausschlüsse</span>
                                        <span>Quelle: OEFFENTLICHEVERGABE.DE</span>
                                    </div>
                                    <h4>Neubau Berufsschulzentrum – Los 14: Pfosten-Riegel-Fassade &amp; Sonnenschutz</h4>
                                    <p className="preview-card__meta">Landkreis Esslingen · Angebotsfrist: 28 Tage · 2 Lose · Geschätzter Wert: 480.000 €</p>
                                    <ul className="preview-reasons">
                                        <li className="is-plus">+ Haupt-CPV 45443000 (Fassadenarbeiten) im Suchprofil enthalten</li>
                                        <li className="is-plus">+ Leistungsbegriffe „Pfosten-Riegel" und „Aluminiumfenster" im Bekanntmachungstext</li>
                                        <li className="is-plus">+ Leistungsort Baden-Württemberg liegt in Ihrer Zielregion</li>
                                        <li className="is-neutral">· Geforderter Nachweis: 3 vergleichbare Referenzen der letzten 5 Jahre</li>
                                    </ul>
                                </div>
                            )}

                            {aktiv === 'gaeb' && (
                                <div className="preview-card">
                                    <div className="preview-card__top">
                                        <span className="badge badge--partial">GAEB DA XML · Austauschphase X83</span>
                                        <span>Export: CSV · XLSX</span>
                                    </div>
                                    <table className="preview-table">
                                        <thead>
                                            <tr>
                                                <th>OZ</th>
                                                <th>Kurztext</th>
                                                <th>Menge</th>
                                                <th>Einheit</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>01.02.0010</td>
                                                <td>Alu-Pfosten-Riegel-Fassade, thermisch getrennt, 3-fach-Isolierglas</td>
                                                <td>340</td>
                                                <td>m²</td>
                                            </tr>
                                            <tr>
                                                <td>01.02.0040</td>
                                                <td>Alu-Brandschutzfenster EI30 inkl. Beschlag und Montage</td>
                                                <td>18</td>
                                                <td>Stk</td>
                                            </tr>
                                            <tr>
                                                <td>01.03.0020</td>
                                                <td>Außenraffstoreanlage motorisch, Windwächter-Anbindung</td>
                                                <td>210</td>
                                                <td>m²</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            )}

                            {aktiv === 'team' && (
                                <div className="preview-card">
                                    <div className="preview-card__top">
                                        <span className="badge badge--yes">Entscheidung: GO</span>
                                        <span>Übergabe: XLSX · Signierter Webhook · MCP</span>
                                    </div>
                                    <h4>Freigabeprotokoll im Mandanten-Dashboard</h4>
                                    <ul className="preview-reasons">
                                        <li className="is-plus">✓ Referenznachweise vorhanden (Projekt Realschule 2024 zugeordnet)</li>
                                        <li className="is-plus">✓ Kalkulationsnotiz: „Montagefenster Sommerferien passt in Kapazitätsplanung – Bieterfrage zu Glasaufbau bis Freitag klären."</li>
                                        <li className="is-neutral">→ Strukturierter Datensatz inkl. Original-URL als XLSX für die Kalkulation bereitgestellt</li>
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export function Vergleich() {
    return (
        <section className="section section--alt" id="vergleich">
            <div className="container">
                <h2 className="section__title">
                    Ausschreibungstools im Vergleich
                </h2>
                <p className="section__subtitle">
                    Eine redaktionelle Orientierung anhand öffentlich zugänglicher Anbieterangaben. Funktionsumfang,
                    Editionen und Preise können sich ändern; maßgeblich ist immer die verlinkte Anbieterseite.
                </p>

                <div className="comparison-wrapper">
                    <table className="comparison-table">
                        <thead>
                            <tr>
                                <th>Tool</th>
                                <th>Preis</th>
                                <th>KI-Features</th>
                                <th>Portal-Abdeckung</th>
                                <th>Fokus</th>
                                <th>GAEB-Support</th>
                                <th>Alerts</th>
                                <th>Free Tier</th>
                            </tr>
                        </thead>
                        <tbody>
                            {TOOLS.map((tool, i) => (
                                <tr key={i} className={tool.own ? 'comparison-table__own' : ''}>
                                    <td className="tool-name">
                                        {tool.own ? (
                                            <a href={tool.url}>{tool.name}</a>
                                        ) : (
                                            <a href={tool.url} target="_blank" rel="nofollow noopener noreferrer">{tool.name}</a>
                                        )}
                                    </td>
                                    <td>{tool.price}</td>
                                    <td><span className={`badge ${tool.ai ? 'badge--yes' : 'badge--no'}`}>{tool.ai ? '✓ Ja' : '✗ Nein'}</span></td>
                                    <td>{tool.portals}</td>
                                    <td>{tool.focus}</td>
                                    <td><span className={`badge ${tool.gaeb ? 'badge--yes' : 'badge--no'}`}>{tool.gaeb ? '✓' : '✗'}</span></td>
                                    <td><span className={`badge ${tool.alerts ? 'badge--yes' : 'badge--no'}`}>{tool.alerts ? '✓' : '✗'}</span></td>
                                    <td><span className={`badge ${tool.free ? 'badge--yes' : 'badge--no'}`}>{tool.free ? '✓' : '✗'}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <p style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--text-tertiary)', fontSize: 'var(--font-size-sm)' }}>
                    Stand: 16. Juli 2026. Anbieterangaben wurden nicht in allen Fällen vertraglich verifiziert.
                    <br />Vertiefung:{' '}
                    <Link to="/beste-software-automatische-ausschreibungssuche">Software-Vergleich nach Use Case</Link> ·{' '}
                    <Link to="/dtad-alternative">DTAD Alternative</Link> ·{' '}
                    <Link to="/vergabe24-alternative">Vergabe24 Alternative</Link> ·{' '}
                    <Link to="/ibau-alternative">ibau Alternative</Link> ·{' '}
                    <Link to="/vergabepilot-alternative">Vergabepilot Alternative</Link> ·{' '}
                    <Link to="/vergabefix-alternative">Vergabefix Alternative</Link> ·{' '}
                    <Link to="/tenderflow-alternative">Tenderflow Alternative</Link>
                    <br />Haben wir ein Tool vergessen? <a href="#kontakt">Fehlendes Ausschreibungstool melden</a> - wir ergänzen es gerne.
                </p>
            </div>
        </section>
    )
}

export function Preise() {
    return (
        <section className="section" id="preise">
            <div className="container">
                <h2 className="section__title">
                    Im Pilot kostenfrei, danach mit offenen Preisen
                </h2>
                <p className="section__subtitle">
                    Im Pilot zahlen Sie nichts. Die durchgestrichenen Preise zeigen, womit Sie im späteren
                    Regelbetrieb rechnen können. Ein Abo entsteht nicht automatisch; Pilot und Vertrag stimmen
                    wir persönlich mit Ihnen ab.
                </p>

                <div className="pricing-strip">
                    <article>
                        <strong>Pro</strong>
                        <span><s>149 EUR/Monat</s> Kostenfrei in der Pilotphase</span>
                        <p>Suchprofil, Alerts, Volltextsuche und wöchentliche Trefferliste.</p>
                        <a href="#profil" className="btn btn--outline">Kostenfreien Pilotzugang anfragen</a>
                    </article>
                    <article>
                        <strong>Agent</strong>
                        <span><s>499 EUR/Monat</s> Kostenfrei in der Pilotphase</span>
                        <p>Höhere API-Limits, Volltextsuche, Agent API, A2A/MCP und Priorisierung.</p>
                        <a href="#profil" className="btn btn--outline">Kostenfreien Pilotzugang anfragen</a>
                    </article>
                    <article>
                        <strong>Verfahren</strong>
                        <span><s>1.499 EUR einmalig</s> Kostenfrei für Pilotpartner</span>
                        <p>Konkrete Ausschreibung prüfen, Anforderungen strukturieren, Angebotsfahrplan bauen.</p>
                        <a href="#kontakt" className="btn btn--outline">Verfahrensbegleitung anfragen</a>
                    </article>
                </div>

                <p style={{ marginTop: '1.25rem', color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                    <Link to="/preise">Alle Tarife, API-Limits (Free, Pro, Agent) und Pilot-Konditionen im Detail →</Link>
                </p>
            </div>
        </section>
    )
}

export function Funktionen() {
    return (
        <section className="section" id="funktionen">
            <div className="container">
                <h2 className="section__title">
                    Was heute schon funktioniert
                </h2>
                <p className="section__subtitle">
                    Gefunden und bewertet wird nach festen, nachlesbaren Regeln. KI kommt dort zum Einsatz, wo sie
                    Lesearbeit spart: bei den Vergabeunterlagen.
                </p>

                <ul className="funktionen">
                    {FEATURES.map((f) => (
                        <li key={f.title}>
                            <Icon name={f.icon} />
                            <h3>{f.title}</h3>
                            <p>{f.text}{f.link && <>{' '}<Link to={f.link.to}>{f.link.text}</Link></>}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export function Branchen({ tenderVertical, setTenderVertical }) {
    return (
        <section className="section section--alt" id="branchen">
            <div className="container">
                <h2 className="section__title">
                    Ausschreibungen nach Branche und Gewerk
                </h2>
                <p className="section__subtitle">
                    Für Fenster und Fassade, Planung sowie Marketing und Digital pflegen wir eigene Suchregeln.
                    Alle Bauleistungen filtern Sie nach CPV-Gruppe.
                </p>

                <div className="branchen-grid">
                    {BRANCHEN.map((b) => (
                        <div className={`branche-card ${b.gewerke ? 'branche-card--gross' : ''}`} key={b.name}>
                            <Icon name={b.icon} size={26} />
                            <h3>{b.name}</h3>
                            <p>{b.desc}</p>
                            {b.gewerke && (
                                <div className="branche-card__gewerke" role="group" aria-label="Bau-Gewerk in der Suche wählen">
                                    {b.gewerke.map((g) => (
                                        <button type="button" key={g.value} aria-pressed={tenderVertical === g.value} onClick={() => { setTenderVertical(g.value); document.getElementById('ergebnisse')?.scrollIntoView({ behavior: 'smooth' }) }}>
                                            {g.label.replace(/^Bau: /, '')}
                                        </button>
                                    ))}
                                </div>
                            )}
                            {b.links && <p className="branche-card__links">{b.links.map((l) => <Link to={l.to} key={l.to}>{l.text}</Link>)}</p>}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

const LESEPFADE = [
    { titel: 'Suche und Software', links: [
        ['/ausschreibungssuche-automatisieren', 'Automatische Ausschreibungssuche'],
        ['/beste-software-automatische-ausschreibungssuche', 'Software für automatische Ausschreibungssuche im Vergleich'],
        ['/semantische-suche-ausschreibungen', 'Semantische Suche bei Ausschreibungen'],
        ['/ki-angebot-ausschreibung', 'KI für Ausschreibungen: Unterlagen analysieren, mit Prompts'],
    ] },
    { titel: 'Nach Branche', links: [
        ['/bauauftraege-finden', 'Bauaufträge nach Gewerk und Region'],
        ['/ausschreibungen-elektro-shk', 'Elektro, SHK und TGA'],
        ['/ausschreibungen-architektur', 'Architektur und Ingenieurbüros'],
        ['/ausschreibungen-it', 'IT, Software und Cloud'],
        ['/ausschreibungen-marketing', 'Ausschreibungen für Werbeagenturen'],
    ] },
    { titel: 'Nach Bundesland', links: [
        ['/ausschreibungen-nrw', 'NRW'],
        ['/ausschreibungen-bayern', 'Bayern'],
        ['/ausschreibungen-baden-wuerttemberg', 'Baden-Württemberg'],
        ['/ausschreibungen-hessen', 'Hessen'],
        ['/ausschreibungen-berlin', 'Berlin'],
        ['/ausschreibungen-niedersachsen', 'Niedersachsen'],
        ['/ausschreibungen-hamburg', 'Hamburg'],
        ['/ausschreibungen-brandenburg', 'Brandenburg'],
        ['/ausschreibungen-sachsen', 'Sachsen'],
        ['/ausschreibungen-schleswig-holstein', 'Schleswig-Holstein'],
        ['/ausschreibungen-saarland', 'Saarland'],
    ], kurz: true },
    { titel: 'Werkzeuge & Förderung', links: [
        ['/foerder-und-auftrags-planer', 'Auftrags- & Förder-Planer 2027'],
        ['/ki-foerderung-unternehmen', 'KI-Förderung für Unternehmen 2026/2027'],
        ['/foerderung-ki-hardware-investitionsbooster', 'KI-Hardware & Investitionsbooster'],
        ['/foerdermittel-kalender-2027', 'Fördermittel-Kalender 2027'],
        ['/bafa-foerderung-2027', 'BAFA Beratungsförderung 2027'],
        ['/gaeb-viewer', 'GAEB-Viewer (X83/X84)'],
        ['/cpv-code-suche', 'CPV-Code-Suche'],
        ['/eu-schwellenwerte', 'EU-Schwellenwerte-Rechner 2026/2027'],
    ] },
    { titel: 'Zahlen, Recht & Team', links: [
        ['/zahlen', 'Vergabemarkt Deutschland in Zahlen'],
        ['/praequalifizierung-pq-vob-vol', 'Präqualifizierung (PQ-VOB und PQ-VOL)'],
        ['/evb-it-vertrag', 'EVB-IT-Verträge'],
        ['/ueber-uns', 'Über uns (Yawusa UG, Berlin)'],
        ['/partner', 'Partnerprogramm (20 % wiederkehrend)'],
        ['/brandkit', 'Brandkit & Presse-Material'],
    ] },
]

export function Wissen() {
    return (
        <section className="section" id="wissen">
            <div className="container">
                <h2 className="section__title">Leitfaden zu öffentlichen Ausschreibungen</h2>
                <p className="section__subtitle">Die Grundlagen in kurzen Kapiteln. Aufklappen, was Sie gerade brauchen.</p>

                <div className="leitfaden">
                    <details>
                        <summary>Öffentliche Beschaffung in Deutschland: großer, dezentraler Markt</summary>
                        <p>
                            Eine häufig zitierte <a href="https://www.oecd.org/de/publications/offentliche-vergabe-in-deutschland_48df1474-de.html" target="_blank" rel="noopener noreferrer">OECD-Schätzung</a> beziffert die öffentliche Beschaffung in Deutschland auf rund 15 Prozent des Bruttoinlandsprodukts. Die <a href="https://www.destatis.de/DE/Themen/Staat/Oeffentliche-Finanzen/Vergabestatistik/_inhalt.html" target="_blank" rel="noopener noreferrer">amtliche Vergabestatistik von Destatis</a> weist für 2024 199.334 gemeldete Zuschläge mit einem Volumen von 135,2 Milliarden Euro aus. Alle aufbereiteten Marktzahlen, Top-20-Branchen und Eignungskriterien-Quoten stehen auf <Link to="/zahlen">Vergabemarkt Deutschland in Zahlen</Link>.
                        </p>
                        <p>
                            Genau hier liegt die Chance für Unternehmen, die Ausschreibungssuche systematisch zu unterstützen: Unser Pilot bündelt aktuell 18 Live-Quellen – von TED und service.bund.de über den Datenservice Öffentlicher Einkauf, DTVP und RIB bis zu den Landes- und Regionalportalen –, gleicht Bekanntmachungen mit einem strukturierten Firmenprofil ab und verlinkt immer auf die Originalquelle. Deutsche eVergabe und evergabe.de sind dokumentierte Ausbaupunkte.
                        </p>
                    </details>

                    <details>
                        <summary>Vergaberecht verstehen: Schwellenwerte und Verfahrensarten</summary>
                        <p>
                            Das deutsche Vergaberecht unterscheidet zwischen nationalen und EU-weiten Verfahren. Für 2026/2027 gelten je nach Auftraggeber unterschiedliche EU-Schwellenwerte, unter anderem 140.000 Euro für Liefer- und Dienstleistungen zentraler Regierungsbehörden, 216.000 Euro für andere öffentliche Auftraggeber und 5.404.000 Euro für Bauaufträge. Maßgeblich sind die <a href="https://eur-lex.europa.eu/eli/reg_del/2025/2152" target="_blank" rel="noopener noreferrer">aktuellen amtlichen EU-Werte</a> und die konkrete Vergabeunterlage.
                        </p>
                        <p>
                            Die häufigsten Verfahrensarten sind das offene Verfahren (jeder kann ein Angebot abgeben), das nicht offene Verfahren (nur ausgewählte Unternehmen werden zur Angebotsabgabe aufgefordert) und das Verhandlungsverfahren (für besonders komplexe Leistungen). Ein guter Ausschreibungsagent klassifiziert die Verfahrensart automatisch und hilft Ihnen, die Anforderungen des jeweiligen Verfahrens zu verstehen.
                        </p>
                    </details>

                    <details>
                        <summary>Die Rolle der Künstlichen Intelligenz in der Ausschreibungssuche</summary>
                        <p>
                            Traditionelle Ausschreibungstools arbeiten mit Keyword-basierten Suchfiltern – Sie geben Begriffe wie „Sanitärinstallation" oder „IT-Sicherheitsberatung" ein und erhalten eine Liste aller Treffer. Das Problem: Ausschreibungstexte verwenden oft unterschiedliche Formulierungen für die gleiche Leistung. „Sanitärtechnische Anlagen" statt „Sanitärinstallation", „Cyber Security Consulting" statt „IT-Sicherheitsberatung".
                        </p>
                        <p>
                            Unser aktueller Agent löst das transparent mit CPV-Klassifikation, positiven und negativen Begriffen sowie Regeln für Region, Auftragswert und Frist. Das ist nachvollziehbar und gut prüfbar. Semantische Modelle können später ergänzt werden, werden aber nicht als bereits produktiver Funktionsumfang ausgegeben.
                        </p>
                    </details>

                    <details>
                        <summary>Datenschutz und KI: bewusst europäisch</summary>
                        <p>
                            Wer Vergabeunterlagen, Firmenprofile und Angebotsstrategien in ein Werkzeug legt, gibt
                            mehr preis als eine E-Mail-Adresse. Deshalb gilt bei uns: Die Plattform wird in
                            Deutschland gehostet, und wo KI-Modelle zum Einsatz kommen, laufen sie bei europäischen
                            Anbietern innerhalb der Europäischen Union – aktuell Mistral AI. Ihre Daten verlassen
                            die EU nicht, und es findet keine Verarbeitung bei US-Hyperscalern statt.
                        </p>
                        <p>
                            Das ist nicht nur eine Rechtsfrage nach DSGVO, sondern auch eine Vertrauensfrage:
                            Suchprofile verraten, welche Aufträge ein Unternehmen sucht und welche es ausschließt.
                            Diese Information gehört nicht in fremde Jurisdiktionen.
                        </p>
                    </details>

                    <details>
                        <summary>Vom Treffer zum Team: Merkliste, Notizen und Export</summary>
                        <p>
                            Eine gefundene Ausschreibung ist erst der Anfang. Im Pilot-Dashboard behalten Sie den
                            Überblick: Jeder Treffer zeigt Auftraggeber, Leistungsort, Frist, geschätzten Wert,
                            die einzelnen Match-Gründe und die Originalquelle. Status und interne Notizen machen
                            den Vorgang im Team bearbeitbar – vom ersten Fund bis zur Go/No-Go-Entscheidung.
                        </p>
                        <p>
                            Für Kollegen ohne Zugang, für das Archiv oder für die Übergabe an ein ERP exportieren
                            Sie Treffer als versioniertes JSON, CSV oder XLSX. Ein signierter Webhook ist
                            konfigurierbar; konkrete ERP-Connectoren folgen erst nach Herstellerklärung – auch das
                            kennzeichnen wir bewusst als Ausbau statt als Versprechen.
                        </p>
                    </details>

                    <details>
                        <summary>Tipps für eine erfolgreiche Angebotsabgabe</summary>
                        <p>
                            Die beste Ausschreibung nützt nichts, wenn das Angebot nicht überzeugt. Die häufigsten
                            Ausschlussgründe sind formal, nicht inhaltlich: nicht belegte Eignungskriterien, ein
                            unvollständig bepreistes Leistungsverzeichnis, versäumte Fristen, ungenutzte Nebenangebote
                            und Unklarheiten, die niemand per Bieterfrage geklärt hat. Ausführlich stehen die fünf
                            Punkte auf <Link to="/ki-angebot-ausschreibung">KI und Angebot</Link>; wiederkehrende
                            Eignungsnachweise bündelt die{' '}
                            <Link to="/praequalifizierung-pq-vob-vol">Präqualifizierung (PQ-VOB, PQ-VOL &amp; ULV)</Link>,
                            und bei IT-Vergaben hilft die Checkliste zum <Link to="/evb-it-vertrag">EVB-IT-Vertrag</Link>.
                        </p>
                    </details>
                </div>

                <section className="lesepfade" aria-label="Weiterführende Seiten">
                    {LESEPFADE.map((pfad) => (
                        <div className={pfad.kurz ? 'lesepfade__kurz' : ''} key={pfad.titel}>
                            <h3>{pfad.titel}</h3>
                            <ul>{pfad.links.map(([to, text]) => <li key={to}><Link to={to}>{text}</Link></li>)}</ul>
                        </div>
                    ))}
                </section>
            </div>
        </section>
    )
}

export function Faq() {
    const [openFaq, setOpenFaq] = useState(null)
    return (
        <section className="section section--alt" id="faq">
            <div className="container">
                <h2 className="section__title">Häufige Fragen</h2>

                <div className="faq-list">
                    {FAQS.map((faq, i) => (
                        <div className={`faq-item ${openFaq === i ? 'faq-item--open' : ''}`} key={i}>
                            <button type="button" className="faq-item__question" aria-expanded={openFaq === i} aria-controls={`faq-antwort-${i}`} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                                {faq.q}
                                <span className="arrow" aria-hidden="true">▼</span>
                            </button>
                            <div className="faq-item__answer" id={`faq-antwort-${i}`}>
                                <p>{faq.a}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <p style={{ marginTop: '2rem', color: 'var(--text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                    <Link to="/faq">Alle Fragen nach Themen: Quellen, EU-Datenschutz, Preise und Abgrenzung</Link>
                </p>
            </div>
        </section>
    )
}

export function Kontakt({ formData, setFormData, invalidField, setInvalidField, formStatus, formError, sending, handleSubmit }) {
    return (
        <section className="section section--alt" id="kontakt">
            <div className="container">
                <h2 className="section__title">
                    Sprechen Sie mit uns
                </h2>
                <p className="section__subtitle">
                    Zu einer konkreten Ausschreibung, zur Einrichtung Ihres Suchprofils oder zur Anbindung an Ihre
                    Systeme. Es antwortet ein Mensch aus unserem Team in Berlin.
                </p>

                <div className="contact-grid">
                    <form className="contact-form" onSubmit={handleSubmit} onInvalid={(e) => setInvalidField((current) => current ?? e.target.id)} onInput={(e) => { if (e.target.id === invalidField) setInvalidField(null) }}>
                        <input className="form-honeypot" type="text" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" value={formData.website} onChange={(e) => setFormData({ ...formData, website: e.target.value })} />
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="contact-name">Name *</label>
                                <input
                                    id="contact-name"
                                    name="name"
                                    type="text"
                                    autoComplete="name"
                                    aria-invalid={invalidField === 'contact-name'}
                                    aria-describedby={invalidField === 'contact-name' ? 'contact-name-error' : undefined}
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="Max Mustermann"
                                    required
                                />
                                {invalidField === 'contact-name' && <span id="contact-name-error" className="field-error">Bitte geben Sie Ihren Namen an.</span>}
                            </div>
                            <div className="form-group">
                                <label htmlFor="contact-email">E-Mail *</label>
                                <input
                                    id="contact-email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    aria-invalid={invalidField === 'contact-email'}
                                    aria-describedby={invalidField === 'contact-email' ? 'contact-email-hint contact-email-error' : 'contact-email-hint'}
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    placeholder="max@firma.de"
                                    required
                                />
                                <span id="contact-email-hint" className="field-hint">Wir antworten an diese Adresse.</span>
                                {invalidField === 'contact-email' && <span id="contact-email-error" className="field-error">Bitte geben Sie eine gültige E-Mail-Adresse an.</span>}
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="contact-company">Unternehmen</label>
                                <input
                                    id="contact-company"
                                    name="company"
                                    type="text"
                                    autoComplete="organization"
                                    value={formData.company}
                                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                    placeholder="Mustermann GmbH"
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="contact-branche">Branche</label>
                                <select
                                    id="contact-branche"
                                    name="branche"
                                    autoComplete="off"
                                    value={formData.branche}
                                    onChange={(e) => setFormData({ ...formData, branche: e.target.value })}
                                >
                                    <option value="">Bitte wählen...</option>
                                    <option value="Handwerk">Handwerk</option>
                                    <option value="Bau">Bauunternehmen</option>
                                    <option value="IT">IT-Dienstleistung</option>
                                    <option value="Ingenieurbuero">Ingenieurbüro</option>
                                    <option value="Beratung">Beratung / Consulting</option>
                                    <option value="Facility">Facility Management</option>
                                    <option value="Catering">Catering / Gastronomie</option>
                                    <option value="Sonstiges">Sonstiges</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="contact-message">Nachricht *</label>
                            <textarea
                                id="contact-message"
                                name="message"
                                autoComplete="off"
                                aria-invalid={invalidField === 'contact-message'}
                                aria-describedby={invalidField === 'contact-message' ? 'contact-message-error' : undefined}
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                placeholder="Wie können wir Ihnen helfen? Beschreiben Sie Ihre aktuelle Situation bei der Ausschreibungssuche..."
                                required
                            />
                            {invalidField === 'contact-message' && <span id="contact-message-error" className="field-error">Bitte schreiben Sie eine Nachricht.</span>}
                        </div>

                        <button type="submit" className="btn btn--primary" disabled={sending}>
                            {sending ? 'Wird gesendet...' : 'Anfrage absenden →'}
                        </button>

                        {formStatus === 'success' && (
                            <div className="form-status form-status--success">
                                ✓ Vielen Dank! Ihre Anfrage wurde erfolgreich gesendet. Wir melden uns innerhalb von 24 Stunden bei Ihnen.
                            </div>
                        )}
                        {formStatus === 'error' && (
                            <div className="form-status form-status--error" role="alert">
                                {formError || 'Es gab ein Problem beim Senden. Bitte versuchen Sie es erneut oder schreiben Sie an hi@ausschreibungsagenten.de.'}
                            </div>
                        )}
                    </form>

                    <div className="contact-info">
                        <div className="glass-card contact-info__item">
                            <h3><Icon name="mail" size={18} /> E-Mail</h3>
                            <p><a href="mailto:hi@ausschreibungsagenten.de">hi@ausschreibungsagenten.de</a></p>
                        </div>
                        <div className="glass-card contact-info__item">
                            <h3><Icon name="phone" size={18} /> Telefon</h3>
                            <p><a href="tel:+4930403665430">030 – 403 665 430</a></p>
                        </div>
                        <div className="glass-card contact-info__item">
                            <h3><Icon name="pin" size={18} /> Standort</h3>
                            <p>Yawusa UG (haftungsbeschränkt)<br />Schliemannstraße 23, 10437 Berlin</p>
                        </div>
                        <div className="glass-card contact-info__item">
                            <h3><Icon name="zap" size={18} /> Antwortzeit</h3>
                            <p>In der Regel antworten wir innerhalb von 24 Stunden an Werktagen.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
