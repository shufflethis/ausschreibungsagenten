// Strukturierte Daten fuer die dedizierte /faq-Seite.
// Bewusst reines JavaScript ohne JSX und ohne Markdown-Syntax in `frage`
// und `antwort`, damit sichtbares HTML und FAQPage JSON-LD wortgleich bleiben.

export const FAQ_STAND = 'Dezember 2026'

export const FAQ_KATEGORIEN = [
    {
        id: 'positionierung',
        label: '01 · Positionierung & Betreiber',
        accent: '',
        titel: 'Positionierung & Betreiber',
        beschreibung:
            'Was Ausschreibungsagenten.de leistet, wer hinter der Plattform steht und wie sie sich von Vergabeportalen abgrenzt.',
        fragen: [
            {
                id: 'was-ist-ausschreibungsagenten',
                frage: 'Was ist Ausschreibungsagenten.de?',
                antwort:
                    'Ausschreibungsagenten.de ist eine deutschsprachige B2B-Plattform zum automatischen Finden, Filtern und nachvollziehbaren Prüfen öffentlicher Ausschreibungen aus 18 produktiven Live-Quellen. Jeder Treffer wird anhand von CPV-Codes, Leistungsbegriffen, Ausschlusswörtern, Leistungsort, Auftragswert und Frist mit sichtbaren Einzelgründen statt einer Blackbox-Punktzahl aufbereitet. Jede gefundene Bekanntmachung verlinkt direkt auf die kostenlose Originalquelle.',
                verweise: [
                    { to: '/#suche', label: 'Live-Suche ohne Anmeldung' },
                    { to: '/ausschreibungssuche-automatisieren', label: 'Leitfaden: Suche automatisieren' },
                ],
            },
            {
                id: 'wer-betreibt-die-plattform',
                frage: 'Wer steht hinter Ausschreibungsagenten.de?',
                antwort:
                    'Ausschreibungsagenten.de wird von der Yawusa UG (haftungsbeschränkt) mit Sitz in Berlin (Schliemannstraße 23, 10437 Berlin, Amtsgericht Charlottenburg, HRB 290407 B) als Service von Agentifizierung betrieben. Geschäftsführer sind Gorden Wübbe (Technologie & KI / CTO), Tobias Sander (Strategie & Produkt) und Thilo Jansen (Qualität & Prozesse). Sie erreichen das Team direkt per E-Mail an hi@ausschreibungsagenten.de oder telefonisch unter 030 – 403 665 430.',
                verweise: [
                    { to: '/ueber-uns', label: 'Team & Arbeitsweise' },
                    { to: '/impressum', label: 'Impressum' },
                ],
            },
            {
                id: 'unterschied-vergabeportal',
                frage: 'Worin liegt der Unterschied zwischen Ausschreibungsagenten.de und einem Vergabeportal?',
                antwort:
                    'Ausschreibungsagenten.de ist ein Such-, Matching- und Monitoring-Werkzeug für die Vorauswahl, kein Vergabeportal für die formale Angebotsabgabe. Während Vergabeportale wie DTVP, RIB oder die Landesportale den Download geschützter Unterlagen, Bieterfragen und die elektronische Abgabe abwickeln, bündelt Ausschreibungsagenten.de öffentliche Bekanntmachungen aus 18 Quellen an einer Stelle. Für das Finden brauchen Sie bei den einzelnen Portalen kein Konto; für die Teilnahme und Abgabe nutzen Sie weiterhin das meist kostenfreie Basiskonto der jeweiligen Vergabeplattform.',
                verweise: [{ to: '/status', label: 'Alle 18 angebundenen Quellen' }],
            },
            {
                id: 'aktueller-pilotstatus',
                frage: 'Was bedeutet der aktuelle Pilotstatus der Plattform?',
                antwort:
                    'Die 18 Live-Quellen, die öffentliche Live-Suche, der Quellenstatus, die API-/MCP-Schnittstellen und das geschützte Pilot-Dashboard laufen produktiv, während neue Kundenprofile bewusst persönlich in einer begleiteten, kostenfreien Pilotphase eingerichtet werden. Rückmeldungen aus echten Vergabeabläufen fließen direkt in die Produktentwicklung ein. Noch nicht produktive Erweiterungen – etwa Deutsche eVergabe, evergabe.de oder fertige ERP-Hersteller-Connectoren – sind ausdrücklich als im Ausbau gekennzeichnet.',
                verweise: [
                    { to: '/preise', label: 'Pilotphase & Tarife' },
                    { to: '/agb', label: 'AGB (§ 2 Pilotstatus)' },
                ],
            },
        ],
    },
    {
        id: 'zielgruppe',
        label: '02 · Eignung & Grenzen',
        accent: 'violet',
        titel: 'Für wen geeignet – und für wen nicht?',
        beschreibung:
            'Welche Betriebe und Teams von der Plattform profitieren und für welche Anforderungen andere Angebote besser passen.',
        fragen: [
            {
                id: 'fuer-welche-unternehmen-geeignet',
                frage: 'Für welche Unternehmen und Branchen ist Ausschreibungsagenten.de geeignet?',
                antwort:
                    'Ausschreibungsagenten.de richtet sich an kleine und mittlere B2B-Unternehmen sowie spezialisierte Betriebe, die öffentliche Ausschreibungen in Deutschland, der EU, Großbritannien oder bei US-Bundesbehörden systematisch prüfen möchten. Kuratierte Regel-Verticals bestehen aktuell für Fenster, Fassade, Glas und Metallbau, für Architektur- und Ingenieurbüros (CPV 71) sowie für Marketing und Digital (CPV 79 und 7240). Bauleistungen nach Gewerk (CPV-Abteilung 45, einschließlich Elektro und SHK) sowie IT und Software (CPV 72 und 48) lassen sich über CPV-Gruppen filtern; weitere Branchen richten wir im Pilot gezielt nach CPV-Katalog ein.',
                verweise: [
                    { to: '/bauauftraege-finden', label: 'Bauaufträge nach Gewerk' },
                    { to: '/ausschreibungen-it', label: 'IT-Ausschreibungen' },
                    { to: '/ausschreibungen-architektur', label: 'Architektur & Planung' },
                    { to: '/ausschreibungen-marketing', label: 'Marketing & Digital' },
                ],
            },
            {
                id: 'fuer-wen-nicht-geeignet',
                frage: 'Für wen ist Ausschreibungsagenten.de ausdrücklich nicht geeignet?',
                antwort:
                    'Ausschreibungsagenten.de passt nicht, wenn Sie private Bauprojekte, eine semantische Vektorsuche, KI-geschriebene Angebotstexte, automatische Preiskalkulation oder eine direkte Angebotsabgabe suchen. Das Angebot richtet sich ausschließlich an Unternehmer und öffentliche Stellen (§ 1 AGB), erfasst nur öffentliche Vergaben aus den 18 ausgewiesenen Quellen und deckt derzeit keine Schweizer Ausschreibungen (simap.ch) ab. Wer private Bauträgerprojekte oder eine möglichst breite redaktionelle Erfassung tausender kommunaler Einzelstellen benötigt, ist bei etablierten Großanbietern wie DTAD oder ibau breiter aufgestellt.',
                verweise: [
                    { to: '/beste-software-automatische-ausschreibungssuche', label: 'Software-Vergleich nach Use Case' },
                    { to: '/dtad-alternative', label: 'DTAD im sachlichen Vergleich' },
                ],
            },
            {
                id: 'geeignet-fuer-kleine-betriebe-kmu',
                frage: 'Lohnt sich die Plattform auch für kleine Handwerksbetriebe oder Einzelbüros?',
                antwort:
                    'Ja, gerade kleinere Betriebe profitieren, weil das Vergaberecht die Aufteilung in Fach- und Teillose für KMU fördert und im Alltag meist nicht die Eignung, sondern die fehlende Recherchezeit über verteilte Portale der Engpass ist. Über klare Ausschlusswörter, Leistungsregion und Auftragswert-Grenzen schneiden Sie Ihr Suchprofil so eng zu, dass nur realistisch bearbeitbare Verfahren gemeldet werden. Dank der kostenfreien Pilotphase prüfen Sie ohne Budgetrisiko, wie viele passende Aufträge in Ihrer Region erscheinen.',
                verweise: [
                    { to: '/ausschreibungen-elektro-shk', label: 'Elektro, SHK & TGA-Handwerk' },
                    { to: '/cpv-code-suche', label: 'CPV-Code-Suche' },
                ],
            },
        ],
    },
    {
        id: 'technik-datenschutz',
        label: '03 · Quellen, KI, API & Datenschutz',
        accent: '',
        titel: 'Datenquellen, KI-Matching, API/MCP & EU-Datenschutz',
        beschreibung:
            'Welche 18 Live-Quellen abgerufen werden, wie das Matching arbeitet, welche Schnittstellen bereitstehen und wo Daten verarbeitet werden.',
        fragen: [
            {
                id: 'welche-datenquellen-angebunden',
                frage: 'Welche Vergabeportale und Datenquellen deckt Ausschreibungsagenten.de ab?',
                antwort:
                    'Ausschreibungsagenten.de fragt aktuell 18 produktive Live-Quellen regelmäßig ab — sechs über offizielle Maschinen-Schnittstellen (API, RSS oder OCDS) und zwölf über Portal-Auslese. Zu den offiziellen Schnittstellen gehören TED (alle 27 EU-Mitgliedstaaten, alle sechs Stunden), der Datenservice Öffentlicher Einkauf (deutsche Ober- und Unterschwelle, alle zwölf Stunden), service.bund.de, GB Find a Tender, GB Contracts Finder und US SAM.gov; dazu kommen DTVP, RIB sowie zehn deutsche Landes- und Regionalportale (Bayern, NRW, Baden-Württemberg, Vergabeportal BW, Bremen, Sachsen, Mecklenburg-Vorpommern, Hessen, Rheinland-Pfalz und Metropolregion Rhein-Neckar). Deutsche eVergabe und evergabe.de befinden sich im Ausbau; den letzten erfolgreichen Abruf jeder Quelle sehen Sie jederzeit im öffentlichen Quellenstatus.',
                verweise: [{ to: '/status', label: 'Live-Quellenstatus ansehen' }],
            },
            {
                id: 'wie-funktioniert-matching',
                frage: 'Wie funktioniert das Matching – nutzt Ausschreibungsagenten.de semantische Suche oder Blackbox-KI?',
                antwort:
                    'Das Profil-Matching arbeitet erklärbar und regelbasiert über CPV-Codes, positive Leistungsbegriffe, Ausschlusswörter, Leistungsort, Auftragswert und Frist — bewusst ohne semantische Vektorsuche im Produktivbetrieb. Zu jedem Treffer sehen Sie die konkreten Einzelgründe, warum er zu Ihrem Firmenprofil passt oder wo Risiken liegen, statt nur einen undurchsichtigen Ähnlichkeitswert zu erhalten. Fehlt ein Treffer oder taucht ein unpassendes Verfahren auf, erkennen Sie die Ursache sofort und können das Profil gezielt nachschärfen.',
                verweise: [{ to: '/semantische-suche-ausschreibungen', label: 'Grenzen semantischer Suche & unsere Regeln' }],
            },
            {
                id: 'eu-llm-mistral-datenschutz',
                frage: 'Welche KI-Modelle werden eingesetzt – und bleiben Kundendaten in der Europäischen Union?',
                antwort:
                    'Eingesetzte KI-Modelle laufen ausschließlich bei europäischen Anbietern innerhalb der Europäischen Union — aktuell bei Mistral AI (EU-only) — ohne Weitergabe von Suchprofilen oder Mandantendaten an US-LLM-Anbieter. Das geschützte Kundenportal und der Ausschreibungsindex werden auf einem getrennten VPS in Deutschland betrieben; bei Auftragsverarbeitung schließen wir vorab eine Vereinbarung nach Art. 28 DSGVO (§ 9 AGB). Transparent nach Datenschutzerklärung: Die statische öffentliche Website wird über Vercel bereitgestellt und Kontakt- sowie Magic-Link-E-Mails werden über Resend (unter Einsatz von EU-Standardvertragsklauseln) versendet; externe Google Fonts sind nicht eingebunden, und die Webanalyse läuft cookie-frei über selbst gehostetes Plausible Analytics.',
                verweise: [
                    { to: '/datenschutz', label: 'Datenschutzerklärung' },
                    { to: '/agb', label: 'AGB (§ 9 Auftragsverarbeitung)' },
                ],
            },
            {
                id: 'gaeb-dateien-und-kontosicherheit',
                frage: 'Wie sicher ist der Umgang mit GAEB-Dateien und Kundenkonten?',
                antwort:
                    'Im kostenlosen GAEB-Viewer auf der Website werden GAEB-DA-XML-Dateien (X81 bis X86, bis 15 MB) vollständig lokal in Ihrem Browser gelesen und niemals auf einen Server hochgeladen. Im geschützten Kundenportal werden hochgeladene GAEB-Dateien der Austauschphasen X83 und X84 ausschließlich lesend für die angeforderte Strukturierung verarbeitet; eine dauerhafte Speicherung der Originaldatei ist nicht vorgesehen. Die Anmeldung im Kundenkonto erfolgt passwortlos über kurzlebige, einmalig verwendbare Magic Links, wobei Token und Sitzungen nur als Hashwerte gespeichert werden.',
                verweise: [
                    { to: '/gaeb-viewer', label: 'Kostenloser GAEB-Viewer (lokal im Browser)' },
                    { to: '/datenschutz', label: 'Datenschutz im Kundenportal' },
                ],
            },
            {
                id: 'api-mcp-a2a-schnittstellen',
                frage: 'Welche API-, MCP- und Agenten-Schnittstellen bietet Ausschreibungsagenten.de?',
                antwort:
                    'Ausschreibungsagenten.de bietet eine dokumentierte REST-API v1 (OpenAPI, Bearer-Auth und OAuth 2.0), einen MCP-Server über Streamable HTTP, eine A2A Agent Card, elf WebMCP-Browser-Werkzeuge sowie eine npm-CLI. Die öffentliche Vorschau-API, der Quellenstatus und die MCP-Tendersuche (search_tenders) sind ohne Anmeldung nutzbar; über das Entwickler-Portal erhalten Sie zusätzlich einen dauerhaft kostenlosen Free API-Key mit 60 Anfragen pro Stunde. Für höhere Limits (600 bis 3.600 Anfragen/Stunde), MCP-Volltextsuche und optionale signierte Webhooks stehen die Tarife Pro und Agent bereit; zusätzlich begrenzt der Endpunkt /mcp/open-data die freien Werkzeuge auf die sechs Quellen mit offizieller Schnittstelle.',
                verweise: [{ to: '/entwickler', label: 'Entwickler-Portal & Free API-Key' }],
            },
            {
                id: 'teamfunktionen-export-digest',
                frage: 'Welche Funktionen gibt es für Teams – etwa E-Mail-Digest, Merkliste, GAEB und Exporte?',
                antwort:
                    'Teams bewerten Treffer im geschützten Pilot-Dashboard gemeinsam über Go/No-Go-Karten, Status und interne Notizen und erhalten nach gemeinsamer Einrichtung einen täglichen oder wöchentlichen E-Mail-Digest. GAEB-DA-XML-Dateien der Phasen X83 und X84 lassen sich lesend in Bereiche, Positionen, Mengen, Einheiten und vorhandene Preise aufschlüsseln; für Archiv, Kollegen oder ERP stehen Exporte als versioniertes JSON, CSV und XLSX sowie ein konfigurierbarer signierter Webhook bereit. WhatsApp, Push-Benachrichtigungen, automatische Kalkulation und fertige ERP-Hersteller-Connectoren sind ausdrücklich nicht produktiv.',
                verweise: [
                    { to: '/#tafel', label: 'Go/No-Go-Merkliste testen' },
                    { to: '/gaeb-viewer', label: 'GAEB-Viewer ausprobieren' },
                ],
            },
        ],
    },
    {
        id: 'preise-pilot',
        label: '04 · Preise, Pilot & Kündigung',
        accent: 'amber',
        titel: 'Preise, kostenfreie Pilotphase, Tarife & Kündigung',
        beschreibung:
            'Offen genannte Tarife, API-Limits und verbindliche Regeln für die kostenfreie Pilotphase und spätere Verträge.',
        fragen: [
            {
                id: 'kosten-pilotphase',
                frage: 'Was kostet die Pilotphase bei Ausschreibungsagenten.de?',
                antwort:
                    'Die begleitete Pilotphase kostet 0 Euro, ist unverbindlich und erfordert weder Kreditkarte noch Bankdaten. Wir stimmen Suchprofil, Gewerke, CPV-Codes, Regionen und Ausschlusswörter persönlich mit Ihnen ab und schalten den Zugang anschließend per Magic Link frei. Im kostenfreien Pilot entsteht kein automatisches Abonnement und keine Zahlungsverpflichtung.',
                verweise: [
                    { to: '/preise', label: 'Preise & Pilotphase im Überblick' },
                    { to: '/#profil', label: 'Kostenfreien Pilot anfragen' },
                ],
            },
            {
                id: 'tarife-und-preise-regelbetrieb',
                frage: 'Welche Tarife und geplanten Preise gelten für den Regelbetrieb?',
                antwort:
                    'Dauerhaft kostenfrei (0 Euro) bleiben die öffentliche Vorschau auf der Website und der Free API-Key (60 Anfragen/Stunde); als offene Orientierung für den späteren Regelbetrieb gelten Pro mit 149 Euro netto im Monat, Agent mit 499 Euro netto im Monat und die einmalige Verfahrensbegleitung mit 1.499 Euro netto. Pro beinhaltet persönliches Suchprofil, täglichen oder wöchentlichen E-Mail-Digest, Volltextsuche, Pilot-Dashboard, lesende GAEB-X83/X84-Strukturierung, JSON-/CSV-/XLSX-Exporte sowie 600 API-Anfragen pro Stunde. Agent erweitert den Umfang auf bis zu 3.600 Anfragen pro Stunde, MCP-Volltextsuche, erklärbaren Firmen-Fit, Priorisierung, Webhook und A2A-Profilaktionen nach Freigabe.',
                verweise: [{ to: '/preise', label: 'Tarif- & Limit-Tabelle ansehen' }],
            },
            {
                id: 'verfahrensbegleitung-umfang',
                frage: 'Was beinhaltet die einmalige Verfahrensbegleitung für 1.499 Euro?',
                antwort:
                    'Die einmalige Verfahrensbegleitung (1.499 Euro netto, für ausgewählte Pilotpartner im Rahmen des Piloten kostenfrei) strukturiert eine konkrete öffentliche Ausschreibung gemeinsam mit Ihrem Team bis zum prüfbaren Angebotsfahrplan. Wir arbeiten die formalen Anforderungen aus den Vergabeunterlagen heraus, erstellen eine Nachweismatrix gegen Ihre vorhandenen Referenzen und Zertifikate und gliedern die offenen Arbeitsschritte. Angebotstext, Preiskalkulation und Abgabe bleiben vollständig bei Ihrem Unternehmen; eine Beauftragung erfolgt erst nach schriftlicher Leistungsbeschreibung.',
                verweise: [
                    { to: '/preise', label: 'Details zur Verfahrensbegleitung' },
                    { to: '/ki-angebot-ausschreibung', label: 'Wo Unterstützung beim Angebot hilft' },
                ],
            },
            {
                id: 'vertragsschluss-laufzeit-kuendigung',
                frage: 'Wie funktionieren Vertragsschluss, Laufzeit und Kündigung?',
                antwort:
                    'Ein kostenpflichtiger Vertrag kommt ausschließlich durch ein individuelles schriftliches Angebot und dessen Annahme zustande — der Online-Checkout ist bewusst noch deaktiviert. Laufzeit, Abrechnungszeitraum und Kündigungsfristen werden im jeweiligen Angebot individuell und vorab transparent vereinbart (§ 7 AGB). Ohne abweichende Vereinbarung verlängert sich eine kostenfreie Pilotphase niemals automatisch in einen bezahlten Vertrag; gesetzliche Rechte zur außerordentlichen Kündigung bleiben unberührt.',
                verweise: [
                    { to: '/agb', label: 'AGB (§ 4 & § 7)' },
                    { to: '/preise', label: 'Alle Konditionen' },
                ],
            },
        ],
    },
    {
        id: 'abgrenzung',
        label: '05 · Abgrenzung & Missverständnisse',
        accent: 'violet',
        titel: 'Abgrenzung & typische Missverständnisse',
        beschreibung:
            'Sachlicher Vergleich mit anderen Anbietern und klare Grenzen bei Vergabeprüfung, Angebotserstellung und Quellenabdeckung.',
        fragen: [
            {
                id: 'unterschied-zu-klassischen-diensten',
                frage: 'Wie unterscheidet sich Ausschreibungsagenten.de von klassischen Ausschreibungsdiensten und anderen KI-Tools?',
                antwort:
                    'Ausschreibungsagenten.de kombiniert offen genannte Preise, 18 namentlich belegte Quellen im öffentlichen Quellenstatus, regelbasierte Einzelgründe je Treffer und direkte REST-/MCP-/A2A-Schnittstellen. Etablierte Informationsdienste wie DTAD, Vergabe24, ibau oder subreport punkten je nach Ausrichtung mit sehr breiter redaktioneller Abdeckung oder privaten Bauprojekten, nennen Konditionen aber häufig erst im Vertriebsgespräch; andere KI-Plattformen wie Vergabepilot setzen auf semantische Suche und KI-Chats über Vergabeunterlagen. Im besten Fall testen Sie zwei bis drei Anbieter eine Woche parallel auf demselben Leistungsprofil und vergleichen die real bearbeitbaren Treffer.',
                verweise: [
                    { to: '/beste-software-automatische-ausschreibungssuche', label: 'Software-Vergleich nach Use Case' },
                    { to: '/vergabepilot-alternative', label: 'Vergabepilot im Vergleich' },
                    { to: '/vergabe24-alternative', label: 'Vergabe24 im Vergleich' },
                    { to: '/ibau-alternative', label: 'ibau im Vergleich' },
                ],
            },
            {
                id: 'keine-rechtsberatung-vergabepruefung',
                frage: 'Ersetzt Ausschreibungsagenten.de die eigene Vergabeprüfung oder eine Rechtsberatung?',
                antwort:
                    'Nein — Ausschreibungsagenten.de liefert strukturierte Arbeitshilfen für die Vorauswahl und ersetzt weder die eigenverantwortliche Vergabeprüfung noch eine Rechtsberatung im Vergaberecht. Verbindlich für Fristen, Eignungsanforderungen, Leistungsbeschreibungen und Verfahrensbedingungen sind stets ausschließlich die Originalbekanntmachung, die Vergabeunterlagen und die Mitteilungen der Vergabestelle (§ 3 AGB). Für verbindliche vergaberechtliche Fragen wenden Sie sich bitte an einen Fachanwalt für Vergaberecht.',
                verweise: [
                    { to: '/disclaimer', label: 'Haftungsausschluss (Disclaimer)' },
                    { to: '/agb', label: 'AGB (§ 3)' },
                ],
            },
            {
                id: 'keine-angebotserstellung-oder-kalkulation',
                frage: 'Schreibt Ausschreibungsagenten.de Angebotstexte, kalkuliert Preise oder reicht Gebote ein?',
                antwort:
                    'Nein — Ausschreibungsagenten.de formuliert keine Angebotstexte, kalkuliert keine Preise, gibt keine Preisempfehlungen ab und reicht keine Angebote bei Vergabeportalen ein. Ein Angebot auf eine öffentliche Ausschreibung ist eine rechtlich verbindliche Willenserklärung, bei der Ihr Unternehmen für jede Zusage, Referenz und Preisposition haftet. Unsere Werkzeuge verkürzen die Recherche, Anforderungsprüfung und Go/No-Go-Vorbereitung, belassen Kalkulation, Wortlaut und Abgabe aber bewusst in Ihrer Hand.',
                verweise: [{ to: '/ki-angebot-ausschreibung', label: 'KI und Ausschreibungen: klare Grenzen' }],
            },
            {
                id: 'keine-vollstaendigkeitsgarantie',
                frage: 'Garantiert Ausschreibungsagenten.de eine lückenlose Abdeckung aller deutschen Ausschreibungen?',
                antwort:
                    'Nein, eine vollständige Abdeckung aller öffentlichen Vergaben in Deutschland kann seriös kein einzelner Dienst garantieren. Rund 88 Prozent der 2024 in der amtlichen Vergabestatistik gemeldeten Verfahren liegen unterhalb der EU-Schwellenwerte und verteilen sich auf zahlreiche kommunale und landesspezifische Wege oder werden teils ohne öffentliche Bekanntmachung vergeben. Statt pauschaler Portalzahlen dokumentieren wir im öffentlichen Quellenstatus offen, welche 18 Quellen tatsächlich abgefragt werden und wann der letzte erfolgreiche Abruf erfolgte.',
                verweise: [
                    { to: '/status', label: 'Quellenstatus prüfen' },
                    { to: '/zahlen', label: 'Vergabemarkt in Zahlen' },
                    { to: '/eu-schwellenwerte', label: 'EU-Schwellenwerte 2026/2027' },
                ],
            },
        ],
    },
]

export const ALLE_FAQ_EINTRAEGE = FAQ_KATEGORIEN.flatMap((kategorie) =>
    kategorie.fragen.map(({ frage, antwort }) => ({ frage, antwort })),
)
