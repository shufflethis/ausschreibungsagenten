import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import TierUplinkSection from './components/TierUplinkSection'
import {
    SEITEN_TIER_KONFIG,
    TIER_1_HUBS,
    VERGLEICHS_HUBS,
    tierUplinksFuer,
} from './data/tierLinks'
import { indexableRoutes, routeByPath } from './routes'

const VERGLEICHS_PFADE = Object.keys(VERGLEICHS_HUBS)

function zeigeUplinks(pfad) {
    return render(
        <MemoryRouter initialEntries={[pfad]}>
            <TierUplinkSection currentPath={pfad} />
        </MemoryRouter>,
    )
}

describe('Reverse-Silo TierUplinkSection & Konfiguration', () => {
    it('deckt jede indexierbare Route im Manifest ab und verweist nur auf gueltige cleanUrls', () => {
        for (const route of indexableRoutes) {
            expect(SEITEN_TIER_KONFIG[route.path], `Tier-Konfig fehlt fuer ${route.path}`).toBeDefined()
        }

        const anchorZuPfad = new Map()
        for (const eintrag of [...Object.values(TIER_1_HUBS), ...Object.values(VERGLEICHS_HUBS)]) {
            expect(eintrag.path === '/' || !eintrag.path.endsWith('/'), `Trailing-Slash in ${eintrag.path}`).toBe(true)
            const ziel = routeByPath(eintrag.path)
            expect(ziel?.index, `Ziel ${eintrag.path} nicht indexierbar`).toBe(true)
            expect(anchorZuPfad.has(eintrag.anchor), `Doppelter Anchor "${eintrag.anchor}"`).toBe(false)
            anchorZuPfad.set(eintrag.anchor, eintrag.path)
        }
    })

    it('gibt fuer jede indexierbare Unterseite 1 Tier-1-Ziel plus 2-3 Pillar-Hubs ohne Self-Links aus', () => {
        for (const route of indexableRoutes) {
            if (route.path === '/') {
                expect(tierUplinksFuer('/')).toBeNull()
                continue
            }
            const daten = tierUplinksFuer(route.path)
            expect(daten, `Uplinks fehlen fuer ${route.path}`).not.toBeNull()
            expect(daten.primary, `Primary Money Page fehlt fuer ${route.path}`).not.toBeNull()
            expect(daten.pillars.length, `Pillar-Anzahl fuer ${route.path}`).toBeGreaterThanOrEqual(2)
            expect(daten.pillars.length, `Pillar-Anzahl fuer ${route.path}`).toBeLessThanOrEqual(3)

            const alleZiele = [
                daten.primary.path,
                ...daten.pillars.map((p) => p.path),
                ...daten.siblings.map((s) => s.path),
            ]
            expect(alleZiele, `Self-Link auf ${route.path}`).not.toContain(route.path)
            expect(new Set(alleZiele).size, `Doppelte Ziele auf ${route.path}`).toBe(alleZiele.length)
        }
    })

    it('ergaenzt auf allen Vergleichsseiten 2-3 thematische Geschwister-Vergleiche (Tier 2 <-> Tier 2)', () => {
        for (const pfad of VERGLEICHS_PFADE) {
            const daten = tierUplinksFuer(pfad)
            expect(daten.siblings.length, `Geschwister-Vergleiche auf ${pfad}`).toBeGreaterThanOrEqual(2)
            expect(daten.siblings.length, `Geschwister-Vergleiche auf ${pfad}`).toBeLessThanOrEqual(3)
            for (const sibling of daten.siblings) {
                expect(VERGLEICHS_PFADE).toContain(sibling.path)
                expect(sibling.path).not.toBe(pfad)
            }
        }
    })

    it('normalisiert Trailing-Slashes und verhindert Self-Links auch bei unsauberer URL', () => {
        const daten = tierUplinksFuer('/dtad-alternative/?ref=test#top')
        expect(daten).not.toBeNull()
        const ziele = [daten.primary.path, ...daten.pillars.map((p) => p.path), ...daten.siblings.map((s) => s.path)]
        expect(ziele).not.toContain('/dtad-alternative')
    })

    it('rendert nichts auf Startseite, Rechtsseiten, noindex-Routen und 404', () => {
        for (const ausgeschlossen of ['/', '/impressum', '/datenschutz', '/agb', '/disclaimer', '/login', '/unbekannt']) {
            const { container } = zeigeUplinks(ausgeschlossen)
            expect(container.innerHTML, `Unerwartete Ausgabe fuer ${ausgeschlossen}`).toBe('')
        }
    })

    it('rendert als semantische <section> (niemals <nav>) mit Money-Page, Pillar-Hubs und Geschwister-Vergleichen', () => {
        const { container } = zeigeUplinks('/dtad-alternative')
        const sektion = container.querySelector('section.tier-uplink')
        expect(sektion).not.toBeNull()
        expect(container.querySelector('nav')).toBeNull()

        const links = within(sektion).getAllByRole('link')
        const hrefs = links.map((a) => a.getAttribute('href'))
        expect(hrefs).toContain('/beste-software-automatische-ausschreibungssuche')
        expect(hrefs).toContain('/preise')
        expect(hrefs).toContain('/vergabepilot-alternative')
        expect(hrefs).not.toContain('/dtad-alternative')
        expect(screen.getByRole('heading', { name: 'Weitere Anbieter-Vergleiche' })).toBeInTheDocument()
    })
})
