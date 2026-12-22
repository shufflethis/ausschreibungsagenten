export const ausschreibungssucheAutomatisieren = {
    path: '/ausschreibungssuche-automatisieren',
    h1: 'Automatische Ausschreibungssuche: passende Ausschreibungen finden, ohne Portale abzuklappern',
    heroBild: {
        src: '/hero/ausschreibungssuche-automatisieren-laptop.webp',
        alt: 'Zwei Kollegen prüfen automatisch gefundene Ausschreibungen am Laptop',
    },
    direktantwort:
        'Eine automatische Ausschreibungssuche fragt Vergabeportale regelmäßig ab und vergleicht jede neue Bekanntmachung mit Ihrem Suchprofil: CPV-Codes, Suchbegriffe, Ausschlüsse, Leistungsort, Auftragswert und Frist. Sie sehen nur passende öffentliche Ausschreibungen, jeweils mit Begründung und Link zur Originalquelle. Statt viele Portale einzeln zu öffnen, prüfen Sie eine sortierte Trefferliste.',
    fakten: {
        datenstand: '12. August 2026',
        kopf: ['Ebene', 'Beispiele', 'Warum sie einzeln nötig ist'],
        zeilen: [
            ['EU', 'TED', 'Verfahren oberhalb der EU-Schwellenwerte, alle 27 Mitgliedstaaten'],
            ['Bund', 'service.bund.de, Datenservice Öffentlicher Einkauf', 'Bundesbehörden, Ober- und Unterschwelle'],
            ['E-Vergabe', 'DTVP, RIB', 'Plattformen, über die viele Stellen gemeinsam ausschreiben'],
            ['Land und Region', 'Bayern, NRW, Baden-Württemberg, Hessen, Bremen, Sachsen, MV, Rheinland-Pfalz, Rhein-Neckar', 'Landesrecht und eigene Portale je Bundesland'],
            ['Vereinigtes Königreich', 'Find a Tender, Contracts Finder', 'Seit dem EU-Austritt eigene Bekanntmachungswege'],
            ['USA (Bund)', 'SAM.gov Contract Opportunities', 'Zentrale Bundesplattform, Klassifikation nach NAICS statt CPV'],
        ],
    },
    abschnitte: [
        {
            titel: 'Öffentliche Ausschreibungen finden: warum die Suche von Hand Aufträge kostet',
            absaetze: [
                'Öffentliche Auftraggeber veröffentlichen ihre Vergaben nicht an einer Stelle. Bund, Länder und Kommunen nutzen verschiedene Vergabeplattformen, EU-weite Ausschreibungen stehen zusätzlich auf TED. Wer neue Ausschreibungen von Hand sucht, zahlt dafür dreifach:',
            ],
            liste: [
                '**Zeit:** Jede Quelle einzeln zu prüfen bindet Arbeitszeit, die später beim Schreiben des Angebots fehlt.',
                '**Streuung:** Breite Suchbegriffe liefern das falsche Gewerk, die falsche Region und Aufträge, die nicht zum Betrieb passen.',
                '**Fristen:** Bei offenen Verfahren oberhalb der EU-Schwellenwerte liegt die Mindestfrist bei 35 Tagen, national oft bei 10 bis 15 Werktagen. Wer davon zwei Wochen verliert, gibt ein schwaches Angebot ab oder gar keins.',
            ],
        },
        {
            titel: 'So funktioniert eine automatische Ausschreibungssuche',
            absaetze: [
                'Zuerst werden die Portale regelmäßig abgerufen, über Schnittstellen, Datendienste oder die öffentlichen Seiten der Portale. Danach wird jede Ausschreibung zugeordnet. Dafür gibt es in der EU ein einheitliches Vokabular, das Common Procurement Vocabulary, kurz CPV. Jede Bekanntmachung trägt mindestens einen CPV-Code, der die Leistung klassifiziert.',
                'Dann folgt der Abgleich mit dem Suchprofil. Dabei zählt nicht nur, ob ein Suchbegriff vorkommt, sondern ob Leistungsort, Auftragswert und Frist zum Betrieb passen und ob Ausschlüsse greifen. Aus diesen Einzelprüfungen entsteht ein Wert, der sich aufschlüsseln lässt: Sie sehen, welches Kriterium wie viel beigetragen hat.',
                'Von da an arbeiten Sie mit Treffern statt mit Portalen. Sie öffnen die Vergabeunterlagen beim Original, prüfen die Eignung und entscheiden, ob Sie als Bieter teilnehmen.',
            ],
        },
        {
            titel: 'Suchprofil einrichten: vier Angaben, die am meisten bringen',
            absaetze: [
                'Ob die Suche relevante Ausschreibungen liefert, hängt fast vollständig am Suchprofil. Diese vier Angaben tragen am meisten:',
            ],
            liste: [
                '**Leistungen in der Sprache der Vergabestellen.** „Sanitärtechnische Anlagen“ ist häufiger als „Sanitärinstallation“.',
                '**Ausschlusswörter** für alles, was Sie nicht anbieten. Sie sparen mehr Zeit als jeder zusätzliche Suchbegriff.',
                '**Leistungsort und Radius.** Ein Auftrag 400 Kilometer entfernt ist kein Treffer, auch wenn das Gewerk passt.',
                '**Auftragswert von und bis.** Zu große Lose kosten Zeit ohne Aussicht, zu kleine lohnen den Aufwand nicht.',
            ],
            prompts: [
                {
                    name: 'Prompt: Suchprofil für Ausschreibungen erstellen',
                    text: `Erstelle aus unserer Leistungsbeschreibung ein Suchprofil für öffentliche Ausschreibungen in Deutschland.

Unsere Leistungen: [zwei bis fünf Sätze]
Was wir nicht anbieten: [Leistungen]
Einsatzgebiet: [Orte mit Umkreis oder Bundesländer]
Auftragsgröße: [von, bis]

Liefere:
1. Bis zu zehn passende CPV-Codes mit Bezeichnung, die wichtigsten zuerst. Kennzeichne Codes, bei denen du unsicher bist.
2. 15 Suchbegriffe, wie Vergabestellen sie verwenden, mit Synonymen und zusammengesetzten Wörtern.
3. Zehn Ausschlusswörter mit kurzer Begründung.
4. Drei Titel typischer Ausschreibungen, die wir finden sollten, und drei, die nicht passen.`,
                },
            ],
            hinweis: 'Prüfen Sie jeden vorgeschlagenen Code in der amtlichen CPV-Liste, denn KI-Assistenten verwechseln Nummern und Bezeichnungen. Häufig genutzte Codes finden Sie in unserer [CPV-Code-Suche](/cpv-code-suche).',
        },
        {
            titel: 'KI-Ausschreibungssuche oder feste Regeln?',
            absaetze: [
                'Viele Anbieter werben mit KI-gestützter Suche: Sie beschreiben Ihr Unternehmen in eigenen Worten, das System sucht nach ähnlichen Texten. Das findet auch Ausschreibungen, in denen Ihr Suchbegriff nicht vorkommt. Schwieriger wird es bei der Frage, warum ein Treffer fehlt. Ein Ähnlichkeitswert lässt sich nicht nachlesen.',
                'Wir bewerten Treffer deshalb nach festen Regeln und zeigen jeden Grund einzeln. KI setzen wir dort ein, wo sie Lesearbeit abnimmt: beim [Analysieren der Vergabeunterlagen](/ki-angebot-ausschreibung). Die Abwägung im Detail steht unter [Semantische Suche bei Ausschreibungen](/semantische-suche-ausschreibungen).',
            ],
        },
        {
            titel: 'Woran Sie eine brauchbare Lösung erkennen',
            absaetze: [
                'Der wichtigste Prüfstein ist die Begründung. Ein Dienst, der einen Treffer meldet, ohne zu sagen warum, lässt sich nicht korrigieren: Sie können weder das Suchprofil nachschärfen noch beurteilen, ob die Lücke am Werkzeug oder an Ihren Angaben liegt. Konkrete Kriterien für die Auswahl stellt der [Software-Vergleich nach Use Case](/beste-software-automatische-ausschreibungssuche) gegenüber.',
                'Der zweite Prüfstein ist der Quellennachweis. Zu jedem Treffer gehört ein Link auf die Originalbekanntmachung und die Angabe, wann diese Quelle zuletzt erfolgreich abgefragt wurde. Bei uns steht das im [Quellenstatus](/status). Für Baubetriebe lohnt zusätzlich der Blick auf [Bauaufträge nach Gewerk und Region](/bauauftraege-finden); alle Konditionen stehen auf der [Preisseite](/preise).',
                'Gerade kleine Betriebe profitieren. Das Vergaberecht teilt große Aufträge in Lose auf, damit auch sie öffentliche Aufträge gewinnen können. Meist fehlt ihnen nicht die Eignung oder die passende Referenz, sondern die Zeit, alle Portale im Blick zu behalten.',
            ],
        },
    ],
    abgrenzung: {
        titel: 'Was Automatisierung an dieser Stelle nicht leistet',
        absaetze: [
            'Automatisiert wird das Finden und Vorsortieren, nicht das Gewinnen. Die Prüfung der Eignungskriterien, die Kalkulation und der Angebotstext bleiben Ihre Arbeit. Dort entscheidet sich der Zuschlag.',
            'Auch die Abdeckung hat Grenzen. Kein Dienst kennt alle Portale Deutschlands vollständig; unterschwellige Vergaben werden zudem nicht überall veröffentlicht. Wer eine lückenlose Abdeckung verspricht, kann sie nicht belegen. Prüfbar ist nur, welche Quellen tatsächlich abgefragt werden und wann zuletzt.',
        ],
    },
    faq: [
        {
            frage: 'Welche kostenlosen Ausschreibungsplattformen gibt es?',
            antwort: 'Kostenlos durchsuchen können Sie unter anderem TED für EU-weite Verfahren, service.bund.de und den Datenservice Öffentlicher Einkauf für Deutschland sowie die Portale der Länder. Unsere Live-Suche fasst 18 solcher Quellen zusammen, ebenfalls kostenlos und ohne Anmeldung.',
        },
        {
            frage: 'Bekomme ich neue Ausschreibungen automatisch per E-Mail?',
            antwort: 'Den E-Mail-Digest testen wir gerade mit Pilotbetrieben. Wenn Sie ihn nutzen möchten, melden Sie sich über die Pilotanfrage. Wir schalten ihn dann je Suchprofil täglich oder wöchentlich frei. Schon heute können Sie ohne Konto eine Suche im Browser speichern und sehen beim nächsten Besuch neue Treffer und geänderte Fristen.',
        },
        {
            frage: 'Wie oft werden die Portale abgefragt?',
            antwort: 'Das hängt an der Quelle. TED wird alle sechs Stunden abgefragt, der Datenservice Öffentlicher Einkauf alle zwölf Stunden, weil die Tagespakete erst nach Mitternacht bereitstehen. Der Quellenstatus zeigt zu jeder Quelle den letzten erfolgreichen Abruf.',
        },
        {
            frage: 'Brauche ich für jedes Vergabeportal ein eigenes Konto?',
            antwort: 'Zum Finden nicht, denn die Bekanntmachungen sind öffentlich. Für die Teilnahme am Vergabeverfahren, also Unterlagen herunterladen und das Angebot abgeben, brauchen Sie häufig ein Konto beim jeweiligen Portal. Das Basiskonto ist bei den meisten Portalen kostenlos.',
        },
        {
            frage: 'Was kostet eine automatische Ausschreibungssuche?',
            antwort: 'Die Pilotphase bei uns ist kostenfrei und unverbindlich. Für den anschließenden Regelbetrieb liegt der Pro-Tarif bei 149 Euro im Monat (Suchprofil, Alerts, Volltextsuche und wöchentliche Trefferlisten) und der Agent-Tarif mit höheren API-Limits bei 499 Euro im Monat. Der Online-Checkout wird erst nach der persönlichen Pilotphase freigeschaltet.',
        },
    ],
    ctaKontext: 'Ausschreibungssuche automatisieren',
    ctaTitel: 'Suchprofil im Pilot einrichten',
    ctaText:
        'Wir legen gemeinsam Gewerke, Regionen, Ausschlusswörter und Auftragsgrößen fest und zeigen Ihnen die ersten Treffer, jeweils mit den Gründen, aus denen sie zu Ihnen passen.',
    querverweise: [
        { path: '/semantische-suche-ausschreibungen', text: 'Warum reine Stichwortsuche an Vergabesprache scheitert' },
        { path: '/ki-angebot-ausschreibung', text: 'Was KI beim Angebot wirklich leisten kann' },
        { path: '/ausschreibungen-marketing', text: 'Ausschreibungen Marketing, PR & Digital-Agenturen' },
        { path: '/status', text: 'Quellenstatus: welche Portale wann zuletzt abgefragt wurden' },
    ],
}
