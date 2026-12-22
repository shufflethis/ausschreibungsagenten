import { fireEvent, render, screen, within } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import InhaltsSeite from './components/InhaltsSeite'
import { SsrKontext } from './components/SsrKontext'

const SEITE = {
    path: '/agb',
    h1: 'Wie automatisiere ich die Ausschreibungssuche?',
    direktantwort:
        'Eine automatisierte Ausschreibungssuche fragt alle relevanten Vergabeportale regelmäßig ab und gleicht jede Bekanntmachung mit einem hinterlegten Firmenprofil ab.',
    fakten: {
        datenstand: '12. August 2026',
        kopf: ['Quelle', 'Ebene'],
        zeilen: [
            ['TED', 'EU'],
            ['service.bund.de', 'Bund'],
        ],
    },
    abschnitte: [
        { titel: 'Was dabei passiert', absaetze: ['Erster Absatz.', 'Zweiter Absatz.'] },
    ],
    abgrenzung: {
        titel: 'Was das nicht leistet',
        absaetze: ['Angebotstexte werden nicht geschrieben.'],
    },
    faq: [
        { frage: 'Kostet das etwas?', antwort: 'Der Pro-Tarif kostet 149 Euro im Monat.' },
        { frage: 'Wie oft wird gesucht?', antwort: 'Mehrmals täglich, je nach Quelle.' },
        { frage: 'Welche Portale?', antwort: 'Derzeit 18 Live-Quellen.' },
    ],
    ctaKontext: 'Automatisierte Ausschreibungssuche',
    querverweise: [
        { path: '/ueber-uns', text: 'Wer dahintersteht' },
        { path: '/status', text: 'Quellenstatus ansehen' },
    ],
}

function zeige(seite = SEITE) {
    return render(
        <MemoryRouter>
            <InhaltsSeite seite={seite} />
        </MemoryRouter>,
    )
}

describe('Schablone fuer Inhaltsseiten', () => {
    it('zeigt Prompts vollstaendig an und kopiert genau diesen Text', async () => {
        const writeText = vi.fn().mockResolvedValue()
        vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } })
        const text = 'Zeile eins\n- Zeile „zwei“'
        const { container } = zeige({ ...SEITE, abschnitte: [{ titel: 'Prompts', absaetze: ['Text.'], prompts: [{ name: 'Prompt 1', text }] }] })
        expect(container.querySelector('pre').textContent).toBe(text)
        fireEvent.click(screen.getByRole('button', { name: 'Prompt 1 kopieren' }))
        expect(await screen.findByText('Kopiert')).toBeInTheDocument()
        expect(writeText).toHaveBeenCalledWith(text)
        vi.unstubAllGlobals()
    })

    it('stellt die Direktantwort vor alle anderen Abschnitte', () => {
        const { container } = zeige()
        const text = container.textContent
        expect(text.indexOf('Vergabeportale regelmäßig')).toBeLessThan(text.indexOf('Erster Absatz'))
    })

    it('zeigt Ueberschrift, Faktentabelle mit Datenstand und Abgrenzung', () => {
        zeige()
        expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Wie automatisiere ich')
        const tabelle = screen.getByRole('table')
        expect(within(tabelle).getByText('service.bund.de')).toBeInTheDocument()
        expect(screen.getByText(/Stand: 12\. August 2026/)).toBeInTheDocument()
        expect(screen.getByText('Angebotstexte werden nicht geschrieben.')).toBeInTheDocument()
    })

    it('rendert jede FAQ-Frage und jeden Querverweis', () => {
        zeige()
        for (const eintrag of SEITE.faq) {
            expect(screen.getByText(eintrag.frage)).toBeInTheDocument()
        }
        expect(screen.getByRole('link', { name: 'Quellenstatus ansehen' })).toHaveAttribute('href', '/status')
    })

    it('fuehrt die Handlungsaufforderung direkt auf das Pilotprofil mit Thema als Query', () => {
        zeige()
        const ziel = new URL(
            screen.getByRole('link', { name: /Pilotzugang anfragen/ }).getAttribute('href'),
            'https://www.ausschreibungsagenten.de',
        )
        // Reihenfolge ist entscheidend: das Fragment muss "profil" allein
        // sein, sonst springt der Browser nicht ans Formular.
        expect(ziel.hash).toBe('#profil')
        expect(ziel.searchParams.get('thema')).toBe('Automatisierte Ausschreibungssuche')
        expect(screen.getByText(/0 € in der Pilotphase/)).toBeInTheDocument()
    })

    it('erlaubt Sonderseiten wie /partner ein eigenes CTA-Ziel und eigenen Button-Text', () => {
        zeige({ ...SEITE, ctaKontext: 'Partnerprogramm', ctaAnker: 'kontakt', ctaKnopf: 'Partneranfrage senden' })
        const link = screen.getByRole('link', { name: 'Partneranfrage senden' })
        expect(link.getAttribute('href')).toBe('/?thema=Partnerprogramm#kontakt')
    })

    it('gibt die FAQ beim Server-Rendern als FAQPage-Schema aus', () => {
        const markup = renderToString(
            <SsrKontext.Provider value={true}>
                <MemoryRouter>
                    <InhaltsSeite seite={SEITE} />
                </MemoryRouter>
            </SsrKontext.Provider>,
        )
        const roh = markup
            .replace(/^[\s\S]*?<script type="application\/ld\+json">/, '')
            .replace(/<\/script>[\s\S]*$/, '')
        const daten = JSON.parse(roh)
        const faq = daten['@graph'].find((k) => k['@type'] === 'FAQPage')
        expect(faq.mainEntity).toHaveLength(3)
        expect(faq.mainEntity[0].name).toBe('Kostet das etwas?')
    })

    it('wirft, wenn die Direktantwort fehlt', () => {
        expect(() => zeige({ ...SEITE, direktantwort: '' })).toThrow(/Direktantwort/)
    })

    it('verwandelt interne Inline-Links, Fett- und Code-Auszeichnungen ohne rohes Markdown', () => {
        const { container } = zeige({
            ...SEITE,
            abschnitte: [
                {
                    titel: 'Quellen',
                    absaetze: [
                        'Alle Details zu **Bayern** stehen auf `vergabe.bayern.de`, im [Quellenstatus](/status) und unter [Preise](/preise).',
                    ],
                },
            ],
        })
        expect(screen.getByRole('link', { name: 'Quellenstatus' })).toHaveAttribute('href', '/status')
        expect(screen.getByRole('link', { name: 'Preise' })).toHaveAttribute('href', '/preise')
        expect(container.querySelector('strong')).toHaveTextContent('Bayern')
        expect(container.querySelector('code')).toHaveTextContent('vergabe.bayern.de')
        expect(container.textContent).not.toContain('**')
        expect(container.textContent).not.toContain('`')
    })

    it('zeigt auf Artikel-Routen eine sichtbare Autoren-Byline mit Aktualisierungsdatum', () => {
        zeige({ ...SEITE, path: '/bauauftraege-finden' })
        const autorLink = screen.getByRole('link', { name: 'Gorden Wübbe' })
        expect(autorLink).toHaveAttribute('href', '/ueber-uns#gorden-wuebbe')
        expect(document.querySelector('time[datetime="2026-11-22"]')).not.toBeNull()
    })
})
