import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
    EXKLUSIVITAET_CODE,
    EXKLUSIVITAET_MELDUNG,
    istGesperrteSicherheitsDomain,
    pruefeBranchenExklusivitaet,
} from '../lib/branchenExklusivitaet.js'
import profileLeadHandler from './profile-lead.js'
import signupHandler from './signup.js'
import contactHandler from './contact.js'

function mockRes() {
    const headers = {}
    return {
        statusCode: 200,
        body: null,
        headers,
        setHeader(k, v) { headers[k] = v },
        status(code) { this.statusCode = code; return this },
        json(payload) { this.body = payload; return this },
        send(payload) { this.body = payload; return this },
        end() { return this },
    }
}

describe('Branchenexklusivität Sicherheitsgewerbe', () => {
    const origEnv = { ...process.env }

    beforeEach(() => {
        delete process.env.EXCLUDED_SECURITY_DOMAINS
        delete process.env.EXCLUDED_SECURITY_ALLOWLIST
        process.env.RESEND_API_KEY = 're_test_key'
        process.env.AGENTLEADS_API_BASE = 'https://api.example.test'
    })

    afterEach(() => {
        process.env = { ...origEnv }
        vi.restoreAllMocks()
    })

    it('erkennt bekannte Sicherheitsunternehmen samt Subdomains und schont IT-Security', () => {
        expect(istGesperrteSicherheitsDomain('vertrieb@securitas.de')).toBe(true)
        expect(istGesperrteSicherheitsDomain('hr@berlin.securitas.de')).toBe(true)
        expect(istGesperrteSicherheitsDomain('info@koetter.de')).toBe(true)
        expect(istGesperrteSicherheitsDomain('sales@pond-security.com')).toBe(true)
        expect(istGesperrteSicherheitsDomain('info@g4s.de')).toBe(true)
        expect(istGesperrteSicherheitsDomain('info@nordbau.example')).toBe(false)

        expect(
            pruefeBranchenExklusivitaet({
                email: 'ciso@cyber-defense.example',
                company: 'Cyber Security Consulting GmbH',
                industry: 'IT',
                services: 'IT-Sicherheit, NIS-2 und Pentests',
            }),
        ).toBeNull()

        expect(
            pruefeBranchenExklusivitaet({
                email: 'kontakt@dienst.example',
                company: 'Muster Dienst GmbH',
                services: 'Objektschutz und Wachdienst nach § 34a GewO',
            }),
        ).toBe(EXKLUSIVITAET_MELDUNG)
    })

    it('unterstützt EXCLUDED_SECURITY_DOMAINS und EXCLUDED_SECURITY_ALLOWLIST', () => {
        process.env.EXCLUDED_SECURITY_DOMAINS = 'eigene-sperre.example'
        process.env.EXCLUDED_SECURITY_ALLOWLIST = 'securitas.de'
        expect(istGesperrteSicherheitsDomain('a@eigene-sperre.example')).toBe(true)
        expect(istGesperrteSicherheitsDomain('partner@securitas.de')).toBe(false)
    })

    it('blockiert /api/profile-lead bei @securitas.de mit HTTP 403 ohne Resend-Versand', async () => {
        const fetchSpy = vi.spyOn(globalThis, 'fetch')
        const res = mockRes()
        await profileLeadHandler(
            {
                method: 'POST',
                headers: { origin: 'https://www.ausschreibungsagenten.de', 'x-forwarded-for': '203.0.113.10' },
                body: {
                    email: 'vertrieb@securitas.de',
                    company: 'Securitas GmbH',
                    services: 'Sicherheitsdienste',
                },
            },
            res,
        )
        expect(res.statusCode).toBe(403)
        expect(res.body.code).toBe(EXKLUSIVITAET_CODE)
        expect(res.body.error).toContain('Exklusivitätsklausel')
        expect(fetchSpy).not.toHaveBeenCalled()
    })

    it('blockiert /api/signup bei @securitas.de mit HTTP 403 vor Upstream-Aufruf', async () => {
        const fetchSpy = vi.spyOn(globalThis, 'fetch')
        const res = mockRes()
        await signupHandler(
            {
                method: 'POST',
                headers: {},
                body: { email: 'dev@securitas.de' },
            },
            res,
        )
        expect(res.statusCode).toBe(403)
        expect(res.body.code).toBe(EXKLUSIVITAET_CODE)
        expect(res.body.error).toContain('Exklusivitätsklausel')
        expect(fetchSpy).not.toHaveBeenCalled()
    })

    it('blockiert /api/contact bei @koetter.de mit HTTP 403 ohne Versand', async () => {
        const fetchSpy = vi.spyOn(globalThis, 'fetch')
        const res = mockRes()
        await contactHandler(
            {
                method: 'POST',
                headers: { origin: 'https://www.ausschreibungsagenten.de', 'x-forwarded-for': '203.0.113.11' },
                body: {
                    name: 'Max Muster',
                    email: 'info@koetter.de',
                    message: 'Wir interessieren uns für den Zugang.',
                },
            },
            res,
        )
        expect(res.statusCode).toBe(403)
        expect(res.body.code).toBe(EXKLUSIVITAET_CODE)
        expect(res.body.error).toContain('Exklusivitätsklausel')
        expect(fetchSpy).not.toHaveBeenCalled()
    })
})
