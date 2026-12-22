import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import StrukturierteDaten from './components/StrukturierteDaten'

function jsonLd(pfad, faq) {
    const markup = renderToString(<StrukturierteDaten path={pfad} faq={faq} />)
    const roh = markup
        .replace(/^[\s\S]*?<script type="application\/ld\+json">/, '')
        .replace(/<\/script>[\s\S]*$/, '')
    return JSON.parse(roh)
}

describe('Strukturierte Daten', () => {
    it('nennt die Brotkrumenspur der jeweiligen Seite', () => {
        const daten = jsonLd('/ueber-uns')
        const spur = daten['@graph'].find((k) => k['@type'] === 'BreadcrumbList')
        expect(spur.itemListElement).toHaveLength(2)
        expect(spur.itemListElement[1].item).toContain('/ueber-uns')
    })

    it('laesst die Brotkrumenspur der Startseite einstufig', () => {
        const daten = jsonLd('/')
        const spur = daten['@graph'].find((k) => k['@type'] === 'BreadcrumbList')
        expect(spur.itemListElement).toHaveLength(1)
    })

    it('ergaenzt eine FAQ, wenn Fragen uebergeben werden', () => {
        const daten = jsonLd('/', [{ frage: 'Was kostet es?', antwort: 'Pro kostet 149 Euro pro Monat.' }])
        const faq = daten['@graph'].find((k) => k['@type'] === 'FAQPage')
        expect(faq.mainEntity[0].name).toBe('Was kostet es?')
        expect(faq.mainEntity[0].acceptedAnswer.text).toContain('149')
    })

    it('gibt FAQ-Antworten ohne Markdown-Auszeichnung aus', () => {
        const daten = jsonLd('/', [{ frage: 'Wo?', antwort: 'Im [Vergleich](/preise#x) steht **alles** zu `X83` (Stand 2026).' }])
        const faq = daten['@graph'].find((k) => k['@type'] === 'FAQPage')
        expect(faq.mainEntity[0].acceptedAnswer.text).toBe('Im Vergleich steht alles zu X83 (Stand 2026).')
    })

    it('laesst die FAQ weg, wenn keine Fragen uebergeben werden', () => {
        const daten = jsonLd('/agb')
        expect(daten['@graph'].some((k) => k['@type'] === 'FAQPage')).toBe(false)
    })

    it('kann nicht aus dem script-Tag ausbrechen', () => {
        const markup = renderToString(
            <StrukturierteDaten path="/" faq={[{ frage: '</script><img onerror=x>', antwort: 'harmlos' }]} />,
        )
        expect(markup).not.toContain('</script><img')
        expect(markup).toContain('\\u003c/script')
    })

    it('nennt die Betreiberin mit ladungsfaehiger Anschrift', () => {
        const daten = jsonLd('/')
        const organisation = daten['@graph'].find((k) => k['@type'] === 'Organization')
        expect(organisation.legalName).toContain('Yawusa')
        expect(organisation.address.addressLocality).toBe('Berlin')
        expect(organisation.founder.map((f) => f['@id'])).toEqual([
            'https://www.ausschreibungsagenten.de/ueber-uns#gorden-wuebbe',
            'https://www.ausschreibungsagenten.de/ueber-uns#tobias-sander',
            'https://www.ausschreibungsagenten.de/ueber-uns#thilo-jansen',
        ])
    })

    it('beschreibt die Entitaet, nicht nur ihren Namen', () => {
        const organisation = jsonLd('/')['@graph'].find((k) => k['@type'] === 'Organization')
        expect(organisation.description).toContain('18 Vergabequellen')
        expect(organisation.url).toBe('https://www.ausschreibungsagenten.de/')
        expect(organisation.logo['@type']).toBe('ImageObject')
        expect(organisation.logo.url).toContain('/brand/logo-mark.png')
        expect(organisation.logo.width).toBe(1024)
    })

    it('fuehrt den Dienst nur auf der Startseite und ohne buchbare Offer', () => {
        const start = jsonLd('/')['@graph'].find((k) => k['@type'] === 'Service')
        expect(start.provider['@id']).toBe('https://www.ausschreibungsagenten.de/#organisation')
        expect(start.areaServed.length).toBeGreaterThan(1)
        // Solange der Online-Checkout aus ist, waere eine Offer eine
        // Zusage, die die Website nicht einloest.
        expect(start.offers).toBeUndefined()
        expect(jsonLd('/entwickler')['@graph'].some((k) => k['@type'] === 'Service')).toBe(false)
    })

    it('fuehrt alle drei Gruender auf der Ueber-uns-Seite und bereinigt Gorden Wuebbes Person-Schema', () => {
        const personen = jsonLd('/ueber-uns')['@graph'].filter((k) => k['@type'] === 'Person')
        expect(personen.map((p) => p.name)).toEqual(['Gorden Wübbe', 'Tobias Sander', 'Thilo Jansen'])
        const gorden = personen[0]
        expect(gorden.founder).toBeUndefined()
        expect(gorden.url).toBe('https://www.ausschreibungsagenten.de/ueber-uns#gorden-wuebbe')
        expect(gorden.sameAs).toEqual(['https://www.linkedin.com/in/wuebbe', 'https://x.com/wuebbe'])
        expect(gorden.worksFor[0]['@id']).toBe('https://www.ausschreibungsagenten.de/#organisation')
        expect(gorden.worksFor.map((w) => w.name).filter(Boolean)).toEqual([
            'Agentifizierung',
            'famefact',
            'geo-tool.com',
        ])
        expect(jsonLd('/')['@graph'].some((k) => k['@type'] === 'Person')).toBe(false)
    })

    it('nennt die eigenen Profile (YouTube, GitHub, npm, Smithery) als sameAs', () => {
        const daten = jsonLd('/')
        const organisation = daten['@graph'].find((k) => k['@type'] === 'Organization')
        expect(organisation.sameAs).toContain('https://www.youtube.com/@ausschreibungsagenten')
        expect(organisation.sameAs).toContain('https://github.com/shufflethis/ausschreibungsagenten')
        expect(organisation.sameAs).toContain('https://www.npmjs.com/package/ausschreibungsagenten')
        expect(organisation.sameAs).toContain('https://smithery.ai/servers/@agentifizierung/ausschreibungsagenten')
    })

    it('zeichnet Fachartikel mit Autor, Bild, Erscheinungs- und Aenderungsdatum als Article aus', () => {
        const artikel = jsonLd('/bauauftraege-finden')['@graph'].find((k) => k['@type'] === 'Article')
        expect(artikel.headline).toContain('Bauaufträge finden')
        expect(artikel.author['@type']).toBe('Person')
        expect(artikel.author.name).toBe('Gorden Wübbe')
        expect(artikel.author.sameAs).toEqual(['https://www.linkedin.com/in/wuebbe', 'https://x.com/wuebbe'])
        expect(artikel.datePublished).toBe('2026-11-05')
        expect(artikel.dateModified).toBe('2026-11-22')
        expect(artikel.image).toContain('https://www.ausschreibungsagenten.de/')
        expect(jsonLd('/entwickler')['@graph'].some((k) => k['@type'] === 'Article')).toBe(false)
    })

    it('gibt fuer die Zahlen-Seite ein Dataset-Schema aus', () => {
        const datensatz = jsonLd('/zahlen')['@graph'].find((k) => k['@type'] === 'Dataset')
        expect(datensatz).toBeDefined()
        expect(datensatz.isAccessibleForFree).toBe(true)
        expect(datensatz.description).toContain('88.817')
    })
})
