import { Link, useLocation } from 'react-router-dom'
import { tierUplinksFuer } from '../data/tierLinks'
import { trackEvent } from '../lib/tracking'

// Semantische Reverse-Silo-Sektion direkt innerhalb von <main> (bewusst als
// <section>, niemals als <nav>). Verbindet jede indexierbare Tier-2-, Tier-3-
// und Unter-Hub-Seite kontextuell mit der passenden Tier-1-Money-Page, zwei
// bis drei Pillar-Hubs und bei Vergleichsseiten mit Geschwister-Vergleichen.
export default function TierUplinkSection({ currentPath }) {
    const location = useLocation()
    const pfad = currentPath ?? location.pathname
    const uplinks = tierUplinksFuer(pfad)

    if (!uplinks) return null

    const { primary, pillars, siblings } = uplinks

    return (
        <section className="section section--alt tier-uplink" aria-labelledby="tier-uplink-heading">
            <div className="container">
                <span className="section__label">
                    <span className="pulse"></span> Zentrale Anlaufstellen
                </span>
                <h2 id="tier-uplink-heading" className="tier-uplink__title">
                    Nächste Schritte im Themen-Hub
                </h2>
                <p className="tier-uplink__subtitle">
                    Direkte Einstiege zu Suche, Tarifen und den passenden Kategorie-Leitfäden von Ausschreibungsagenten.de.
                </p>

                <ul className="tier-uplink__grid">
                    {primary ? (
                        <li className="glass-card glass-card--featured tier-uplink__card tier-uplink__card--primary">
                            <span className="tier-uplink__kicker">{primary.kicker}</span>
                            <h3 className="tier-uplink__card-title">
                                <Link
                                    to={primary.path}
                                    onClick={() =>
                                        trackEvent('Querverweis-Geklickt', {
                                            ziel: primary.path,
                                            ort: 'tier-uplink-primary',
                                        })
                                    }
                                >
                                    {primary.anchor}
                                </Link>
                            </h3>
                            <p className="tier-uplink__card-text">{primary.beschreibung}</p>
                        </li>
                    ) : null}

                    {pillars.map((hub) => (
                        <li className="glass-card tier-uplink__card" key={hub.path}>
                            <span className="tier-uplink__kicker">{hub.kicker}</span>
                            <h3 className="tier-uplink__card-title">
                                <Link
                                    to={hub.path}
                                    onClick={() =>
                                        trackEvent('Querverweis-Geklickt', {
                                            ziel: hub.path,
                                            ort: 'tier-uplink-pillar',
                                        })
                                    }
                                >
                                    {hub.anchor}
                                </Link>
                            </h3>
                            <p className="tier-uplink__card-text">{hub.beschreibung}</p>
                        </li>
                    ))}
                </ul>

                {siblings.length > 0 ? (
                    <div className="tier-uplink__siblings">
                        <h3 className="tier-uplink__siblings-title">Weitere Anbieter-Vergleiche</h3>
                        <ul className="tier-uplink__siblings-list">
                            {siblings.map((vergleich) => (
                                <li key={vergleich.path} className="glass-card tier-uplink__sibling-card">
                                    <Link
                                        to={vergleich.path}
                                        className="tier-uplink__sibling-link"
                                        onClick={() =>
                                            trackEvent('Querverweis-Geklickt', {
                                                ziel: vergleich.path,
                                                ort: 'tier-uplink-sibling',
                                            })
                                        }
                                    >
                                        {vergleich.anchor}
                                    </Link>
                                    <p className="tier-uplink__card-text">{vergleich.beschreibung}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                ) : null}
            </div>
        </section>
    )
}
