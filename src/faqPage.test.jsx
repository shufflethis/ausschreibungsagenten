import { StrictMode, act } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'
import { ALLE_FAQ_EINTRAEGE, FAQ_KATEGORIEN } from './data/faqDaten'
import { render } from './entry-server'
import { routeByPath } from './routes'
import { pages } from './seitenLazy'

globalThis.IS_REACT_ACT_ENVIRONMENT = true

afterEach(() => {
    document.body.innerHTML = ''
    window.history.pushState({}, '', '/')
})

describe('Dedizierte /faq-Seite', () => {
    it('enthaelt 5 Kategorien und 18 bis 22 Fragen ohne Markdown-Reste', () => {
        expect(FAQ_KATEGORIEN).toHaveLength(5)
        expect(ALLE_FAQ_EINTRAEGE.length).toBeGreaterThanOrEqual(18)
        expect(ALLE_FAQ_EINTRAEGE.length).toBeLessThanOrEqual(22)

        for (const kategorie of FAQ_KATEGORIEN) {
            expect(kategorie.fragen.length).toBeGreaterThanOrEqual(3)
            for (const eintrag of kategorie.fragen) {
                expect(eintrag.frage.endsWith('?')).toBe(true)
                expect(eintrag.antwort.length).toBeGreaterThan(80)
                expect(eintrag.antwort).not.toMatch(/\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\(\//)
                for (const verweis of eintrag.verweise ?? []) {
                    const pfad = verweis.to.split('#')[0].split('?')[0] || '/'
                    expect(routeByPath(pfad), `Ungueltiges Ziel ${verweis.to}`).toBeDefined()
                }
            }
        }
    })

    it('rendert alle Kategorien und Q&As offen im Server-HTML ohne Accordion', async () => {
        const { html, head } = await render('/faq')

        expect(head).toContain('<title>Häufige Fragen (FAQ) | Ausschreibungsagenten.de</title>')
        expect(head).toContain('rel="canonical" href="https://www.ausschreibungsagenten.de/faq"')
        expect(head).not.toContain('noindex')

        // Kein verstecktes Accordion: alle Antworten offen im HTML
        expect(html).not.toContain('<details')
        expect(html).toContain('<h1')

        const behaelter = document.createElement('div')
        behaelter.innerHTML = html

        const h2Texte = [...behaelter.querySelectorAll('main h2')].map((el) => el.textContent.trim())
        for (const kategorie of FAQ_KATEGORIEN) {
            expect(html).toContain(`id="${kategorie.id}"`)
            expect(html).toContain(`href="#${kategorie.id}"`)
            expect(h2Texte).toContain(kategorie.titel)
        }

        const h3Texte = [...behaelter.querySelectorAll('main article h3')].map((el) => el.textContent.trim())
        const antwortTexte = [...behaelter.querySelectorAll('main article .faq-card__answer')].map((el) =>
            el.textContent.trim(),
        )
        expect(h3Texte).toEqual(ALLE_FAQ_EINTRAEGE.map((e) => e.frage))
        expect(antwortTexte).toEqual(ALLE_FAQ_EINTRAEGE.map((e) => e.antwort))
    })

    it('erzeugt FAQPage JSON-LD exakt synchron zu den sichtbaren Q&As', async () => {
        const { head } = await render('/faq')
        const roh = head.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1]
        expect(roh).toBeTruthy()
        const jsonLd = JSON.parse(roh)
        const faqNode = jsonLd['@graph'].find((k) => k['@type'] === 'FAQPage')
        expect(faqNode).toBeDefined()
        expect(faqNode.mainEntity).toHaveLength(ALLE_FAQ_EINTRAEGE.length)

        faqNode.mainEntity.forEach((item, index) => {
            expect(item['@type']).toBe('Question')
            expect(item.name).toBe(ALLE_FAQ_EINTRAEGE[index].frage)
            expect(item.acceptedAnswer['@type']).toBe('Answer')
            expect(item.acceptedAnswer.text).toBe(ALLE_FAQ_EINTRAEGE[index].antwort)
        })
    })

    it('hydriert /faq im Browser ohne Beanstandung', async () => {
        const { html } = await render('/faq')
        window.history.pushState({}, '', '/faq')
        const wurzel = document.createElement('div')
        wurzel.id = 'root'
        wurzel.innerHTML = html
        document.body.appendChild(wurzel)

        const beanstandungen = []
        await act(async () => {
            hydrateRoot(
                wurzel,
                <StrictMode>
                    <BrowserRouter>
                        <App seiten={pages} />
                    </BrowserRouter>
                </StrictMode>,
                { onRecoverableError: (fehler) => beanstandungen.push(String(fehler?.message ?? fehler)) },
            )
        })

        expect(beanstandungen).toEqual([])
        expect(wurzel.textContent).toContain('Yawusa UG (haftungsbeschränkt)')
        expect(wurzel.textContent).toContain('Mistral AI')
    })
})
