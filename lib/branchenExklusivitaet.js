// Branchenexklusivitaet fuer das Sicherheits- und Bewachungsgewerbe (§ 34a GewO).
// Spiegelt die serverseitige Pruefung im Account-Backend (`security_exclusivity.py`),
// damit gesperrte Domains und eindeutige Bewachungsanfragen bereits an den
// Website-Formularen sauber abgefangen werden. IT-Sicherheit / Cyber Security
// bleibt ausdruecklich erlaubt.

export const EXKLUSIVITAET_CODE = 'BRANCH_EXCLUSIVITY'

export const EXKLUSIVITAET_MELDUNG =
    'Exklusivitätsklausel: Für Unternehmen aus dem Bereich Sicherheits- und ' +
    'Bewachungsdienstleistungen (§ 34a GewO, Objektschutz, Wachdienst) besteht ' +
    'derzeit eine Branchenexklusivität — eine Registrierung ist daher leider nicht möglich.'

export const GESPERRTE_SICHERHEITS_DOMAINS = Object.freeze([
    'securitas.de',
    'securitas.com',
    'koetter.de',
    'koetter-security.de',
    'koetter-services.de',
    'xn--ktter-jua.de',
    'pond-security.com',
    'pond.de',
    'prosegur.de',
    'prosegur.com',
    'g4s.de',
    'g4s.com',
    'vsu-sicherheit.de',
    'vsu.de',
    'power-gruppe.de',
    'power-sicherheit.de',
    'wis-sicherheit.de',
    'wis-dienstleistungen.de',
    'klueh-security.de',
    'dussmann-sicherheit.de',
    'wisag-sicherheit.de',
    'piepenbrock-sicherheit.de',
    'b-o-s-s.de',
    'boss-sicherheit.de',
    'all-service.de',
    'allservice.de',
    'secu-dienst.de',
    'secudienst.de',
    'wach-und-schliess.de',
    'kieler-wach.de',
    'alster-wach.de',
    'nordwach.de',
    'wachtschutz.de',
    'deutsche-wachgesellschaft.de',
    'dwg-sicherheit.de',
    'fraport-security.de',
    'i-sec.com',
    'protectas.de',
    'securlog.de',
    'ziemann-gruppe.de',
    'unicorn-geld.de',
    'bavaria-objektschutz.de',
    'wsb-sicherheit.de',
    'wako-sicherheit.de',
    'sicherheitsdienst-nord.de',
    'dsd-sicherheit.de',
    'dsw-sicherheit.de',
    'gws-sicherheit.de',
    'ssd-sicherheit.de',
    'osg-sicherheit.de',
    'bsg-sicherheit.de',
    'sd-security.de',
    'ib-sicherheit.de',
    'sp-sicherheit.de',
    'wachschutz-berlin.de',
    'berliner-wachdienst.de',
    'bws-sicherheit.de',
    'big-sicherheit.de',
    'stoelting-security.de',
    'stoelting-gruppe.de',
    'xn--stlting-90a.de',
    'wsg-sicherheit.de',
    'sicherheit-nord.de',
    'bds-sicherheit.de',
    'wd-sicherheit.de',
])

// Eindeutige Begriffe des physischen Bewachungsgewerbes (keine Treffer auf IT-Sicherheit / Cyber Security).
const BEWACHUNGS_MUSTER =
    /\b(?:bewachungs(?:gewerbe|dienst\w*|unternehmen|erlaubnis)|objektschutz\w*|wachdienst\w*|wachschutz\w*|werkschutz\w*|revierdienst\w*|streifendienst\w*|pfortendienst\w*|empfangs-\s*und\s*wachdienst\w*|sicherheitsdienst(?:leistung\w*)?|notruf-\s*(?:und\s*)?serviceleitstelle|geld-\s*und\s*werttransport\w*|34\s*a\s*gewo)\b|§\s*34\s*a\b/i

function parseDomainCsv(raw) {
    if (!raw) return []
    return String(raw)
        .split(',')
        .map((item) => item.trim().toLowerCase().replace(/^[@.]+/, ''))
        .filter(Boolean)
}

export function emailDomain(email) {
    const clean = String(email || '').trim().toLowerCase()
    const at = clean.lastIndexOf('@')
    if (at < 0) return ''
    return clean.slice(at + 1).trim().replace(/\.+$/, '')
}

function passtAufDomain(domain, liste) {
    if (!domain || !liste.length) return false
    return liste.some((gesperrt) => domain === gesperrt || domain.endsWith(`.${gesperrt}`))
}

export function istGesperrteSicherheitsDomain(email) {
    const domain = emailDomain(email)
    if (!domain) return false
    const allowlist = parseDomainCsv(process.env.EXCLUDED_SECURITY_ALLOWLIST)
    if (passtAufDomain(domain, allowlist)) return false
    const extra = parseDomainCsv(process.env.EXCLUDED_SECURITY_DOMAINS)
    return passtAufDomain(domain, [...GESPERRTE_SICHERHEITS_DOMAINS, ...extra])
}

export function pruefeBranchenExklusivitaet({ email = '', company = '', industry = '', services = '', message = '' } = {}) {
    const domain = emailDomain(email)
    const allowlist = parseDomainCsv(process.env.EXCLUDED_SECURITY_ALLOWLIST)
    if (domain && passtAufDomain(domain, allowlist)) return null
    if (istGesperrteSicherheitsDomain(email)) return EXKLUSIVITAET_MELDUNG
    const text = [company, industry, services, message].map((v) => String(v || '').trim()).filter(Boolean).join(' ')
    if (text && BEWACHUNGS_MUSTER.test(text)) return EXKLUSIVITAET_MELDUNG
    return null
}
