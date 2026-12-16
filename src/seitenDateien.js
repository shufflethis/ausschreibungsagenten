// Welche Datei unter src/pages welche Seite liefert - die eine Quelle fuer
// drei Verbraucher: das Server-Rendern (alle Seiten fest eingebunden), den
// Browser (jede Seite als eigener, nachgeladener Baustein) und das
// Prerender-Skript (modulepreload fuer den Baustein der jeweiligen Route).
// Bewusst reines JavaScript ohne JSX, wie routes.js.
//
// `name` waehlt einen benannten Export, `props` gibt feste Eigenschaften mit.
const inhalt = (name) => ({ datei: 'Inhaltsseiten', name })

export const seitenDateien = {
    LandingPage: { datei: 'LandingPage' },
    Preise: { datei: 'Preise' },
    Faq: { datei: 'Faq' },
    UeberUns: { datei: 'UeberUns' },
    Entwickler: { datei: 'Entwickler' },
    Status: { datei: 'Status' },
    Brandkit: { datei: 'Brandkit' },
    Zahlen: { datei: 'Zahlen' },
    AusschreibungssucheAutomatisieren: inhalt('AusschreibungssucheAutomatisieren'),
    KiAngebotAusschreibung: inhalt('KiAngebotAusschreibung'),
    SemantischeSucheAusschreibungen: inhalt('SemantischeSucheAusschreibungen'),
    VergabepilotAlternative: inhalt('VergabepilotAlternative'),
    DtadAlternative: inhalt('DtadAlternative'),
    Vergabe24Alternative: inhalt('Vergabe24Alternative'),
    IbauAlternative: inhalt('IbauAlternative'),
    VergabefixAlternative: inhalt('VergabefixAlternative'),
    TenderflowAlternative: inhalt('TenderflowAlternative'),
    Partnerprogramm: inhalt('Partnerprogramm'),
    BesteSoftwareAutomatischeAusschreibungssuche: inhalt('BesteSoftwareAutomatischeAusschreibungssuche'),
    BauauftraegeFinden: inhalt('BauauftraegeFinden'),
    AusschreibungenIt: inhalt('AusschreibungenIt'),
    AusschreibungenArchitektur: inhalt('AusschreibungenArchitektur'),
    AusschreibungenMarketing: inhalt('AusschreibungenMarketing'),
    AusschreibungenElektroShk: inhalt('AusschreibungenElektroShk'),
    AusschreibungenNrw: inhalt('AusschreibungenNrw'),
    AusschreibungenBayern: inhalt('AusschreibungenBayern'),
    AusschreibungenBerlin: inhalt('AusschreibungenBerlin'),
    AusschreibungenHessen: inhalt('AusschreibungenHessen'),
    AusschreibungenBadenWuerttemberg: inhalt('AusschreibungenBadenWuerttemberg'),
    AusschreibungenNiedersachsen: inhalt('AusschreibungenNiedersachsen'),
    AusschreibungenHamburg: inhalt('AusschreibungenHamburg'),
    AusschreibungenBrandenburg: inhalt('AusschreibungenBrandenburg'),
    AusschreibungenSachsen: inhalt('AusschreibungenSachsen'),
    AusschreibungenSchleswigHolstein: inhalt('AusschreibungenSchleswigHolstein'),
    AusschreibungenSaarland: inhalt('AusschreibungenSaarland'),
    KiFoerderungUnternehmen: inhalt('KiFoerderungUnternehmen'),
    FoerderungKiHardwareInvestitionsbooster: inhalt('FoerderungKiHardwareInvestitionsbooster'),
    FoerdermittelKalender2027: inhalt('FoerdermittelKalender2027'),
    BafaFoerderung2027: inhalt('BafaFoerderung2027'),
    EvbItVertrag: inhalt('EvbItVertrag'),
    PraequalifizierungPqVobVol: inhalt('PraequalifizierungPqVobVol'),
    FoerderPlaner: { datei: 'FoerderPlaner' },
    GaebViewer: { datei: 'GaebViewer' },
    CpvSuche: { datei: 'CpvSuche' },
    EuSchwellenwerte: { datei: 'EuSchwellenwerte' },
    Impressum: { datei: 'Impressum' },
    AGB: { datei: 'AGB' },
    Datenschutz: { datei: 'Datenschutz' },
    Disclaimer: { datei: 'Disclaimer' },
    CheckoutSuccess: { datei: 'CheckoutSuccess' },
    Login: { datei: 'Login' },
    CheckEmail: { datei: 'CheckEmail' },
    MagicHandoffExpired: { datei: 'MagicHandoff', props: { expired: true } },
    MagicHandoff: { datei: 'MagicHandoff' },
    KontoRedirect: { datei: 'AppRedirect', props: { path: '/app', title: 'Kundenkonto öffnen' } },
    AbrechnungRedirect: { datei: 'AppRedirect', props: { path: '/app/billing', title: 'Abrechnung öffnen' } },
}

export const seitenPfad = (datei) => `./pages/${datei}.jsx`
