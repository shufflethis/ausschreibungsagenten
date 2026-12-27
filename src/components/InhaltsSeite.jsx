import { Fragment, useState } from 'react'
import { Link } from 'react-router-dom'
import { routeByPath } from '../routes'
import { tierUplinkZielPfade } from '../data/tierLinks'
import { trackEvent } from '../lib/tracking'
import Seo from './Seo'

// Gemeinsame Schablone aller Inhaltsseiten. Die Reihenfolge ist bewusst
// festgelegt und nicht je Seite frei waehlbar:
//
// 1. Direktantwort in 40-60 Woertern, vor jeder Verkaufsaussage. Sie ist
//    die Passage, die KI-Antwortflaechen zitieren.
// 2. Faktenblock mit sichtbarem Datenstand.
// 3. Hauptteil mit Zwischenueberschriften, die echte Fragen abbilden.
// 4. Abgrenzung: was das Produkt an dieser Stelle nicht leistet.
// 5. FAQ - dieselben Eintraege landen ueber Seo im FAQPage-Schema.
// 6. Handlungsaufforderung auf das Pilot-Formular, mit Seitenkontext.
// 7. Querverweise auf verwandte Seiten.

const INLINE_FORMAT = /\[([^\]]+)\]\((\/[^)\s]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g

function formatDatum(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null
    const [jahr, monat, tag] = iso.split('-').map(Number)
    return new Intl.DateTimeFormat('de-DE', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }).format(new Date(Date.UTC(jahr, monat - 1, tag)))
}

// Verwandelt interne Inline-Links ("[Linktext](/pfad)"), "**Fett**" und "`Code`"
// sicher in React-Elemente ohne HTML-Injection. Externe URLs werden bewusst nicht geparst.
export function renderTextMitLinks(text) {
    if (!text || (!text.includes('](') && !text.includes('**') && !text.includes('`'))) return text
    const teile = []
    let letzterIndex = 0
    for (const treffer of text.matchAll(INLINE_FORMAT)) {
        const [voll, label, ziel, fett, code] = treffer
        if (treffer.index > letzterIndex) {
            teile.push(text.slice(letzterIndex, treffer.index))
        }
        if (label && ziel) {
            teile.push(
                <Link
                    key={`${treffer.index}-${ziel}`}
                    to={ziel}
                    onClick={() => trackEvent('Querverweis-Geklickt', { ziel, ort: 'inline' })}
                >
                    {label}
                </Link>,
            )
        } else if (fett) {
            teile.push(<strong key={`${treffer.index}-b`}>{fett}</strong>)
        } else if (code) {
            teile.push(<code key={`${treffer.index}-c`}>{code}</code>)
        }
        letzterIndex = treffer.index + voll.length
    }
    if (letzterIndex === 0) return text
    if (letzterIndex < text.length) teile.push(text.slice(letzterIndex))
    return teile.map((teil, i) => <Fragment key={i}>{teil}</Fragment>)
}

function pflichtfeld(wert, name) {
    if (!wert || (Array.isArray(wert) && wert.length === 0)) {
        throw new Error(`Inhaltsseite ohne ${name}`)
    }
    return wert
}

function PromptBox({ name, text }) {
    const [stand, setStand] = useState('')
    async function kopieren() {
        try {
            await navigator.clipboard.writeText(text)
            setStand('Kopiert')
            trackEvent('Prompt-Kopiert', { name })
        } catch {
            // Ohne Freigabe der Zwischenablage bleibt der Text markierbar.
            setStand('Bitte von Hand markieren')
        }
    }
    return (
        <div className="prompt-box">
            <div className="prompt-box__kopf">
                <h3>{name}</h3>
                <button type="button" onClick={kopieren} aria-label={`${name} kopieren`}>Kopieren</button>
                <span role="status">{stand}</span>
            </div>
            <pre>{text}</pre>
        </div>
    )
}

export default function InhaltsSeite({ seite }) {
    pflichtfeld(seite.direktantwort, 'Direktantwort')
    pflichtfeld(seite.h1, 'Ueberschrift')
    pflichtfeld(seite.faq, 'FAQ')

    const route = routeByPath(seite.path)
    const aktualisiertText = formatDatum(route?.lastmod)
    const uplinkZiele = tierUplinkZielPfade(seite.path)
    const verbleibendeVerweise = (seite.querverweise ?? []).filter(
        (verweis) => !uplinkZiele.has(verweis.path),
    )

    // Query vor Fragment, nicht umgekehrt: "/#profil?thema=..." macht die
    // gesamte Zeichenkette zum Ankernamen, der Browser findet kein Element
    // mit dieser Id und bleibt oben auf der Startseite stehen. Ziel ist
    // standardmaessig das kostenfreie Pilotprofil (#profil); Sonderseiten wie
    // /partner koennen ueber ctaAnker auf #kontakt verweisen.
    const anker = seite.ctaAnker ?? 'profil'
    const kontaktZiel = `/?thema=${encodeURIComponent(seite.ctaKontext ?? seite.h1)}#${anker}`

    return (
        <>
            <Seo path={seite.path} faq={seite.faq} />

            <article className="section inhalt">
                <div className="container">
                    {seite.heroBild ? (
                        <header className="inhalt-hero">
                            <img
                                className="hero-foto"
                                src={seite.heroBild.src}
                                alt={seite.heroBild.alt}
                                width={1920}
                                height={1280}
                                fetchPriority="high"
                            />
                            <div className="hero-foto__schleier" aria-hidden="true"></div>
                            <h1 className="section__title">{seite.h1}</h1>
                        </header>
                    ) : (
                        <h1 className="section__title">{seite.h1}</h1>
                    )}

                    {route?.article ? (
                        <p className="inhalt__byline">
                            Von <Link to="/ueber-uns#gorden-wuebbe">Gorden Wübbe</Link>
                            {aktualisiertText ? (
                                <>
                                    {' '}· Aktualisiert am{' '}
                                    <time dateTime={route.lastmod}>{aktualisiertText}</time>
                                </>
                            ) : null}
                        </p>
                    ) : null}

                    <p className="inhalt__direktantwort">{renderTextMitLinks(seite.direktantwort)}</p>

                    {seite.fakten ? (
                        <div className="inhalt__fakten">
                            <div className="inhalt__tabelle-rahmen">
                                <table>
                                    <thead>
                                        <tr>
                                            {seite.fakten.kopf.map((zelle) => (
                                                <th key={zelle}>{zelle}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {seite.fakten.zeilen.map((zeile) => (
                                            <tr key={zeile.join('|')}>
                                                {zeile.map((zelle, i) =>
                                                    i === 0 ? (
                                                        <th key={zelle} scope="row">{renderTextMitLinks(zelle)}</th>
                                                    ) : (
                                                        <td key={zelle}>{renderTextMitLinks(zelle)}</td>
                                                    ),
                                                )}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <p className="inhalt__datenstand">Stand: {seite.fakten.datenstand}</p>
                        </div>
                    ) : null}

                    {seite.abschnitte.map((abschnitt) => (
                        <section key={abschnitt.titel} className="inhalt__abschnitt">
                            <h2>{abschnitt.titel}</h2>
                            {abschnitt.absaetze.map((absatz) => (
                                <p key={absatz.slice(0, 40)}>{renderTextMitLinks(absatz)}</p>
                            ))}
                            {abschnitt.liste ? (
                                <ul className="inhalt__liste">
                                    {abschnitt.liste.map((punkt) => (
                                        <li key={punkt.slice(0, 40)}>{renderTextMitLinks(punkt)}</li>
                                    ))}
                                </ul>
                            ) : null}
                            {abschnitt.prompts?.map((prompt) => <PromptBox key={prompt.name} {...prompt} />)}
                            {abschnitt.hinweis ? <p>{renderTextMitLinks(abschnitt.hinweis)}</p> : null}
                            {abschnitt.links ? (
                                <ul className="inhalt__liste">
                                    {abschnitt.links.map((link) => (
                                        <li key={link.href}>
                                            <a href={link.href}>{link.text}</a>
                                        </li>
                                    ))}
                                </ul>
                            ) : null}
                        </section>
                    ))}

                    {seite.abgrenzung ? (
                        <section className="inhalt__abgrenzung">
                            <h2>{seite.abgrenzung.titel}</h2>
                            {seite.abgrenzung.absaetze.map((absatz) => (
                                <p key={absatz.slice(0, 40)}>{renderTextMitLinks(absatz)}</p>
                            ))}
                        </section>
                    ) : null}

                    <section className="inhalt__faq">
                        <h2>Häufige Fragen</h2>
                        {seite.faq.map((eintrag) => (
                            <details key={eintrag.frage}>
                                <summary>{eintrag.frage}</summary>
                                <p>{renderTextMitLinks(eintrag.antwort)}</p>
                            </details>
                        ))}
                    </section>

                    <section className="inhalt__cta">
                        <h2>{seite.ctaTitel ?? 'Kostenfrei im Pilot ausprobieren'}</h2>
                        <p>
                            {seite.ctaText ??
                                'Wir richten ein Suchprofil für Ihre Gewerke, Regionen und Auftragsgrößen ein und zeigen Ihnen die ersten Treffer mit Begründung.'}
                        </p>
                        <a
                            className="btn btn--primary"
                            href={kontaktZiel}
                            onClick={() => trackEvent('Pilot-CTA-Geklickt', { ziel: kontaktZiel })}
                        >
                            {seite.ctaKnopf ?? 'Kostenfreien Pilotzugang anfragen'}
                        </a>
                        {anker === 'profil' && (
                            <p className="field-hint">0 € in der Pilotphase · unverbindlich · keine Zahlungsdaten nötig.</p>
                        )}
                    </section>

                    {verbleibendeVerweise.length ? (
                        <section className="inhalt__verweise" aria-labelledby="inhalt-verweise-titel">
                            <h2 id="inhalt-verweise-titel">Weiterführend</h2>
                            <ul>
                                {verbleibendeVerweise.map((verweis) => (
                                    <li key={verweis.path}>
                                        <Link
                                            to={verweis.path}
                                            onClick={() => trackEvent('Querverweis-Geklickt', { ziel: verweis.path, ort: 'verweise' })}
                                        >
                                            {verweis.text}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    ) : null}
                </div>
            </article>
        </>
    )
}
