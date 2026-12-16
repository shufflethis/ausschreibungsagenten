import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { ALLE_FAQ_EINTRAEGE, FAQ_KATEGORIEN, FAQ_STAND } from '../data/faqDaten'
import { trackEvent } from '../lib/tracking'

// Dedizierte /faq-Seite: alle Antworten liegen offen und vollstaendig sichtbar
// im vorgerenderten HTML (H2 je Kategorie, H3 je Frage, kein JS-Accordion).
// Dieselben Eintraege erzeugen ueber <Seo> synchron das FAQPage-JSON-LD.
export default function Faq() {
    return (
        <>
            <Seo path="/faq" faq={ALLE_FAQ_EINTRAEGE} />

            <section className="section faq-hero" id="faq-uebersicht">
                <div className="container">
                    <span className="section__label">
                        <span className="pulse"></span> Häufige Fragen (FAQ)
                    </span>
                    <h1 className="section__title">
                        Häufige Fragen zu <span className="gradient-text">Ausschreibungsagenten.de</span>
                    </h1>
                    <p className="section__subtitle">
                        Direkte, belegte Antworten zu Positionierung, Zielgruppe, den 18 Live-Quellen,
                        erklärbarem Matching, EU-Datenschutz (Mistral AI), Preisen, Pilotphase und klaren
                        Grenzen der Plattform.
                    </p>

                    <div className="faq-hero__meta" aria-label="Überblick">
                        <span className="faq-hero__pill">{FAQ_KATEGORIEN.length} Kategorien</span>
                        <span className="faq-hero__pill">{ALLE_FAQ_EINTRAEGE.length} Fragen direkt beantwortet</span>
                        <span className="faq-hero__pill">Stand: {FAQ_STAND}</span>
                    </div>

                    <nav className="faq-jumpnav" aria-label="FAQ-Kategorien">
                        {FAQ_KATEGORIEN.map((kategorie) => (
                            <a
                                key={kategorie.id}
                                href={`#${kategorie.id}`}
                                className="faq-jumpnav__link"
                            >
                                <span>{kategorie.titel}</span>
                                <span className="faq-jumpnav__count">{kategorie.fragen.length}</span>
                            </a>
                        ))}
                    </nav>
                </div>
            </section>

            {FAQ_KATEGORIEN.map((kategorie, index) => (
                <section
                    key={kategorie.id}
                    id={kategorie.id}
                    className={`section faq-section ${index % 2 === 0 ? 'section--alt' : ''}`}
                    aria-labelledby={`heading-${kategorie.id}`}
                >
                    <div className="container">
                        <div className="faq-section__header">
                            <span
                                className={`section__label${kategorie.accent ? ` section__label--${kategorie.accent}` : ''}`}
                            >
                                <span className="pulse"></span> {kategorie.label}
                            </span>
                            <h2 id={`heading-${kategorie.id}`} className="section__title">
                                {kategorie.titel}
                            </h2>
                            <p className="section__subtitle">{kategorie.beschreibung}</p>
                        </div>

                        <div className="faq-cards">
                            {kategorie.fragen.map((eintrag) => (
                                <article className="glass-card faq-card" id={eintrag.id} key={eintrag.id}>
                                    <h3 className="faq-card__question">{eintrag.frage}</h3>
                                    <p className="faq-card__answer">{eintrag.antwort}</p>
                                    {eintrag.verweise?.length ? (
                                        <p className="faq-card__links">
                                            <span>Weiterführend: </span>
                                            {eintrag.verweise.map((verweis, vIndex) => (
                                                <Fragment key={verweis.to}>
                                                    {vIndex > 0 ? ' · ' : null}
                                                    <Link
                                                        to={verweis.to}
                                                        onClick={() =>
                                                            trackEvent('FAQ-Verweis-Geklickt', {
                                                                ziel: verweis.to,
                                                                frage: eintrag.id,
                                                            })
                                                        }
                                                    >
                                                        {verweis.label}
                                                    </Link>
                                                </Fragment>
                                            ))}
                                        </p>
                                    ) : null}
                                </article>
                            ))}
                        </div>

                        <a href="#faq-uebersicht" className="faq-section__top">
                            ↑ Zur Themenübersicht
                        </a>
                    </div>
                </section>
            ))}

            <section className="section faq-cta-section">
                <div className="container">
                    <div className="inhalt__cta faq-cta">
                        <h2>Ihre Frage war nicht dabei?</h2>
                        <p>
                            Schreiben Sie uns direkt an{' '}
                            <a href="mailto:hi@ausschreibungsagenten.de">hi@ausschreibungsagenten.de</a>{' '}
                            oder rufen Sie unter{' '}
                            <a href="tel:+4930403665430">030 – 403 665 430</a> an. Im kostenfreien
                            Pilot prüfen wir Ihr Leistungsprofil persönlich anhand echter
                            Ausschreibungen.
                        </p>
                        <div className="faq-cta__actions">
                            <a
                                href="/?thema=FAQ-Anfrage#profil"
                                className="btn btn--primary"
                                onClick={() => trackEvent('FAQ-CTA-Geklickt', { ziel: 'profil' })}
                            >
                                Kostenfreien Pilotzugang anfragen
                            </a>
                            <a
                                href="/?thema=Frage%20aus%20den%20FAQ#kontakt"
                                className="btn btn--outline"
                                onClick={() => trackEvent('FAQ-CTA-Geklickt', { ziel: 'kontakt' })}
                            >
                                Direkt Frage stellen
                            </a>
                        </div>
                        <p className="field-hint">
                            0 € in der Pilotphase · unverbindlich · keine Zahlungsdaten nötig.
                        </p>
                    </div>
                </div>
            </section>
        </>
    )
}
