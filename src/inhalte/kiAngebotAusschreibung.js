export const kiAngebotAusschreibung = {
    path: '/ki-angebot-ausschreibung',
    h1: 'KI für Ausschreibungen: Unterlagen analysieren, das Angebot selbst verantworten',
    heroBild: {
        src: '/hero/ki-angebot-ausschreibung-planung.webp',
        alt: 'Team plant ein Angebot für eine öffentliche Ausschreibung mit Notizen und Laptop',
    },
    direktantwort:
        'KI für Ausschreibungen spart vor allem Lesearbeit: Sie analysiert die Vergabeunterlagen, listet Fristen, Eignungskriterien, Nachweise und Zuschlagskriterien auf und zeigt Lücken. Damit entscheiden Sie schneller, ob sich ein Angebot lohnt. Angebotstext, Preise und rechtsverbindliche Erklärungen bleiben Ihre Arbeit, denn Ihr Unternehmen haftet für jede Angabe.',
    fakten: {
        datenstand: '12. August 2026',
        kopf: ['Arbeitsschritt', 'Maschinell sinnvoll?', 'Warum'],
        zeilen: [
            ['Anforderungen aus Unterlagen herauslesen', 'Ja', 'Mühsam, gut prüfbar, wiederholt sich in jedem Verfahren'],
            ['Nachweise zuordnen und Lücken zeigen', 'Ja', 'Vergleich gegen ein gepflegtes Archiv, Ergebnis ist belegbar'],
            ['Go/No-Go früh einschätzen', 'Ja', 'Feste Kriterien: Frist, Wert, Ort, Eignung'],
            ['Formularfelder vorbefüllen', 'Mit Vorbehalt', 'Nur als Entwurf, jede Angabe muss geprüft werden'],
            ['Angebotstext schreiben', 'Nein', 'Inhaltliche Zusage mit Rechtsfolge, nicht delegierbar'],
            ['Preise kalkulieren', 'Nein', 'Betriebswirtschaftliche Entscheidung, keine Textaufgabe'],
        ],
    },
    abschnitte: [
        {
            titel: 'Ausschreibung analysieren: was Sie aus den Unterlagen wissen müssen',
            absaetze: [
                'Vor jedem Angebot stehen drei Fragen: Dürfen wir teilnehmen, können wir liefern, lohnt es sich? Die Antworten verteilen sich bei öffentlichen Ausschreibungen auf Bekanntmachung, Bewerbungsbedingungen, Leistungsbeschreibung, Vertragsbedingungen und Formblätter. Welche Regeln gelten, hängt vom Vergabeverfahren ab: Für Liefer- und Dienstleistungen ist es oberhalb der EU-Schwellenwerte die VgV, darunter meist die UVgO, für Bauleistungen die VOB/A.',
                'Diese Checkliste reicht für eine erste Analyse der Ausschreibungsunterlagen:',
            ],
            liste: [
                '**Fristen:** Angebotsfrist, Frist für Bieterfragen, Bindefrist und Ausführungszeitraum.',
                '**Eignungskriterien:** Mindestumsatz, Referenzen, Personal, Zertifikate und Versicherungen, jeweils mit dem geforderten Nachweis.',
                '**Ausschlussgründe:** Eigenerklärungen, etwa zu den §§ 123 und 124 GWB.',
                '**Zuschlagskriterien:** Zählt nur der Preis oder auch Konzept, Qualität und Termine, und mit welcher Gewichtung?',
                '**Leistungsumfang:** Lose, Mengen, Optionen und ob Nebenangebote zugelassen sind.',
                '**Vertragsbedingungen:** Vertragsstrafen, Sicherheiten, Haftung und Zahlungsziele.',
                '**Abgabe:** alle Formblätter, die geforderte Form und das Portal, über das Sie einreichen.',
            ],
        },
        {
            titel: 'Drei Prompts: Vergabeunterlagen mit KI analysieren',
            absaetze: [
                'Die Prompts sind für ChatGPT, Claude, Mistral und andere KI-Assistenten gedacht, die Dokumente lesen können. Sie verlangen zu jeder Aussage eine Fundstelle, weil ein Sprachmodell Lücken sonst mit plausiblen Sätzen füllt.',
                'Laden Sie nur hoch, was Sie hochladen dürfen, und nutzen Sie für Firmendaten nur Werkzeuge, die Ihr Unternehmen freigegeben hat.',
            ],
            prompts: [
                {
                    name: 'Prompt 1: Ausschreibung analysieren',
                    text: `Du hilfst einem Bieter, eine öffentliche Ausschreibung zu prüfen. Grundlage sind nur die angehängten Vergabeunterlagen.

Regeln:
- Nenne zu jeder Angabe die Fundstelle: Datei, Seite oder Abschnitt.
- Steht etwas nicht in den Unterlagen, schreibe „nicht angegeben“. Rate nicht.
- Übernimm Fristen, Beträge und Mindestanforderungen wörtlich.
- Melde Widersprüche zwischen den Dokumenten.

Erstelle diese Übersicht:
1. Auftraggeber, Vergabestelle, Verfahrensart, Leistungsort
2. Fristen: Angebotsfrist, Bieterfragen, Bindefrist, Ausführungszeitraum
3. Leistungsumfang: Lose, Mengen, Optionen, Nebenangebote
4. Eignungskriterien als Tabelle: Anforderung | Mindestwert | geforderter Nachweis | Fundstelle
5. Zuschlagskriterien mit Gewichtung
6. Vertragsbedingungen mit Risiko: Vertragsstrafen, Sicherheiten, Haftung, Zahlungsziele
7. Checkliste aller Formblätter, Nachweise und Konzepte, die mit dem Angebot abzugeben sind, auch solcher, die nur bei den Zuschlagskriterien genannt werden
8. Unklare Punkte, die eine Bieterfrage wert sind`,
                },
                {
                    name: 'Prompt 2: Eignung prüfen und Go/No-Go vorbereiten',
                    text: `Vergleiche die Ausschreibung mit unserem Firmenprofil und bereite eine Go/No-Go-Entscheidung vor.

Firmenprofil:
- Leistungen: [Stichworte]
- Einsatzgebiet: [Region]
- Jahresumsatz der letzten drei Jahre: [Beträge]
- Referenzen: [Auftrag, Auftraggeber, Wert, Jahr]
- Zertifikate und Versicherungen mit Gültigkeit: [Liste]
- Freie Kapazität im Ausführungszeitraum: [Personen oder Tage]

Arbeite so:
1. Tabelle: Anforderung | erfüllt, nicht erfüllt oder unklar | Beleg aus dem Profil | Fundstelle in den Unterlagen
2. Trenne Ausschlusskriterien von Punkten, die nur Wertung kosten.
3. Nenne Lücken, die sich bis zur Angebotsfrist schließen lassen, etwa durch Nachunternehmer oder eine Bietergemeinschaft.
4. Schließe mit den drei stärksten Gründen dafür und den drei stärksten dagegen.

Triff keine Entscheidung. Werte fehlende Angaben als „unklar“, nie als erfüllt.`,
                },
                {
                    name: 'Prompt 3: Bieterfragen an die Vergabestelle formulieren',
                    text: `Formuliere aus den unklaren Punkten Bieterfragen an die Vergabestelle.

Regeln:
- Eine Frage pro Punkt, sachlich und kurz, mit Dokument und Seite.
- Keine Angaben, die unser Unternehmen, unsere Preise oder eine fehlende Eignung erkennen lassen. Die Antworten gehen in der Regel an alle Bieter.
- Frage nur, was die Unterlagen wirklich offen lassen. Nenne bei Widersprüchen beide Stellen.
- Sortiere nach Wichtigkeit: Was verhindert ein Angebot, was verändert den Preis, was dient nur der Klarstellung?

Nenne außerdem die Frist für Bieterfragen und den vorgeschriebenen Weg.`,
                },
            ],
            hinweis: 'Öffnen Sie danach jede Fundstelle, von der Ihre Entscheidung abhängt. Maßgeblich sind immer die Originalunterlagen und die Antworten der Vergabestelle.',
        },
        {
            titel: 'Wo KI im Ausschreibungsprozess Zeit spart',
            absaetze: [
                'Die zeitraubende Arbeit steckt vor dem Schreiben. Vergabeunterlagen umfassen oft hunderte Seiten in vielen Dokumenten. Daraus die eigentlichen Anforderungen herauszuziehen ist mühsam, folgt aber jedes Mal demselben Muster. Dafür eignet sich künstliche Intelligenz.',
                'Der zweite Hebel ist der Abgleich mit dem, was Sie ohnehin haben. Wer Referenzen, Umsatzangaben, Versicherungsnachweise und Zertifikate einmal geordnet ablegt oder über eine [Präqualifizierung (PQ-VOB, PQ-VOL & ULV)](/praequalifizierung-pq-vob-vol) zentral hinterlegt, kann jede neue Ausschreibung dagegen halten: Was ist vorhanden, was fehlt, was ist abgelaufen? Wie häufig diese Nachweise in EU-Verfahren gefordert werden, zeigt unsere [Korpus-Auswertung unter Zahlen & Statistik](/zahlen).',
                'Um passende öffentliche Ausschreibungen zu finden, braucht es dagegen nicht zwingend KI. Hier zählen gut abgedeckte Vergabeportale und ein sauberes Suchprofil, siehe [Automatische Ausschreibungssuche](/ausschreibungssuche-automatisieren).',
            ],
        },
        {
            titel: 'Was unser KI-Agent konkret tut',
            absaetze: ['Im Kundenbereich übernimmt ein KI-Agent diese Schritte. Er läuft derzeit mit Ihrem eigenen API-Schlüssel. Was er vorbefüllt, bleibt offen, bis jemand aus Ihrem Team es bestätigt:'],
            liste: [
                'Anforderungen aus den Vergabeunterlagen herauslesen und benennen, aus welcher Datei und welcher Stelle sie stammen.',
                'Einen unverbindlichen Entwurf zum Vorbefüllen wiederkehrender Angaben, der ausdrücklich zu prüfen ist.',
                'Offene Punkte als Aufgaben für Ihr Team anlegen.',
            ],
        },
        {
            titel: 'Was ohne KI nach festen Regeln läuft',
            absaetze: ['Drei Teile sind bewusst regelbasiert, damit Sie jedes Ergebnis nachlesen können:'],
            liste: [
                'Eine Nachweismatrix: welche geforderten Nachweise vorliegen, welche fehlen und welche abgelaufen sind, bei vorhandenen Nachweisen mit dem Gültigkeitsdatum.',
                'Eine Go/No-Go-Karte nach festen Kriterien: Frist, Auftragswert, Leistungsort und Eignungsanforderungen.',
                'GAEB-Dateien der Austauschphasen X83 und X84 lesend aufschlüsseln: Bereiche, Positionen, Mengen, Einheiten und vorhandene Preise.',
            ],
        },
        {
            titel: 'Warum „ChatGPT schreibt mein Angebot“ der falsche Ansatz ist',
            absaetze: [
                'Ein Angebot auf eine öffentliche Ausschreibung ist kein Text, sondern eine Willenserklärung. Jede Angabe darin, ob Referenz, Umsatz, Zertifikat, Preis oder Termin, ist eine verbindliche Zusage, an der Ihr Unternehmen später gemessen wird. Ein Sprachmodell, das plausibel klingende Formulierungen erzeugt, erzeugt an genau dieser Stelle ein Haftungsrisiko.',
                'Dazu kommt ein formaler Grund: Öffentliche Auftraggeber schließen unvollständige Angebote aus. Fehlt im Leistungsverzeichnis eine bepreiste Position, droht der Ausschluss, egal wie gut der Begleittext war. Der Aufwand liegt selten in der Sprache, sondern in der Vollständigkeit.',
            ],
        },
        {
            titel: 'Fünf Punkte, an denen Angebote scheitern',
            absaetze: [
                'Viele Ausschlussgründe sind formal, nicht inhaltlich:',
            ],
            liste: [
                'Eignungskriterien nicht erfüllt oder nicht belegt: Umsatz, Referenzen, Zertifikate, Versicherungsnachweis.',
                'Leistungsverzeichnis unvollständig bepreist; jede Position braucht einen Preis.',
                'Angebotsfrist überschritten. Zu spät ist zu spät, auf die Minute.',
                'Nebenangebote nicht genutzt, obwohl zugelassen: eine verschenkte Chance.',
                'Unklarheiten nicht geklärt, obwohl Bieterfragen über das Vergabeportal möglich sind.',
            ],
        },
    ],
    abgrenzung: {
        titel: 'Was wir ausdrücklich nicht tun',
        absaetze: [
            'Wir formulieren keine Angebotstexte, ermitteln keine Preise, geben keine Preisempfehlung ab und reichen nichts ein. Diese Schritte gehören in Ihre Verantwortung, weil an ihnen die Zusage und die Haftung hängen.',
            'Der Vorbefüll-Entwurf ist ausdrücklich unverbindlich: Er spart Tipparbeit bei wiederkehrenden Angaben, ersetzt aber keine Prüfung. Ebenso ist die Nachweismatrix nur so gut wie das hinterlegte Archiv: Sie zeigt, was dort steht, und erfindet nichts dazu.',
        ],
    },
    faq: [
        {
            frage: 'Welche KI eignet sich für Ausschreibungen?',
            antwort: 'Um einzelne Vergabeunterlagen zu verstehen, reicht ein allgemeiner KI-Assistent wie ChatGPT, Claude oder Mistral mit einem klaren Prompt. Für die laufende Arbeit zählen drei Dinge: eine Fundstelle zu jeder Aussage, ein bekannter Ort der Datenverarbeitung und der Abgleich mit Ihren Nachweisen. Kriterien und Anbieter vergleicht unser [Software-Vergleich](/beste-software-automatische-ausschreibungssuche).',
        },
        {
            frage: 'Kann ich ChatGPT für Ausschreibungen nutzen?',
            antwort: 'Ja, zum Verstehen und Strukturieren: Unterlagen zusammenfassen, Fristen auflisten, Bieterfragen vorbereiten. Kritisch wird es, sobald Inhalte ungeprüft ins Angebot wandern. Referenzen, Zahlen und Zusagen müssen aus Ihren echten Unterlagen stammen, nicht aus einer Textvorhersage.',
        },
        {
            frage: 'Ersetzt die KI-Analyse die Prüfung der Originalunterlagen?',
            antwort: 'Nein. Die Analyse zeigt, wo Sie hinsehen müssen. Verbindlich sind nur die Vergabeunterlagen und die Antworten der Vergabestelle. Prüfen Sie mindestens Fristen, Mindestanforderungen und Zuschlagskriterien im Original.',
        },
        {
            frage: 'Dürfen Vergabeunterlagen in ein KI-Werkzeug hochgeladen werden?',
            antwort: 'Das hängt an den Bedingungen des Verfahrens und an Ihrem eigenen Datenschutz. Unterlagen enthalten regelmäßig Angaben Dritter. Prüfen Sie, wo die Daten verarbeitet werden und ob sie zum Training verwendet werden dürfen. Im Zweifel bleibt die Verarbeitung im eigenen Haus.',
        },
        {
            frage: 'Was ist eine Go/No-Go-Karte?',
            antwort: 'Eine kurze Entscheidungsvorlage zu einer konkreten Ausschreibung: Frist, Auftragswert, Leistungsort und Eignungsanforderungen im Abgleich mit Ihrem Profil, dazu die offenen Punkte. Sie ersetzt keine Entscheidung, macht aber früh sichtbar, ob sich der Aufwand lohnt.',
        },
    ],
    ctaKontext: 'KI-Unterstützung beim Angebot',
    ctaTitel: 'Eine konkrete Ausschreibung gemeinsam durchgehen',
    ctaText:
        'Im Pilot nehmen wir ein laufendes Verfahren, lesen die Anforderungen heraus, halten sie gegen Ihre Nachweise und bauen daraus einen Fahrplan bis zur Abgabe.',
    querverweise: [
        { path: '/ausschreibungssuche-automatisieren', text: 'Wie die Suche nach passenden Verfahren automatisiert wird' },
        { path: '/semantische-suche-ausschreibungen', text: 'Warum wir nicht auf semantische Vektorsuche setzen' },
        { path: '/ausschreibungen-marketing', text: 'Ausschreibungen Marketing, PR & Digital-Agenturen' },
        { path: '/entwickler', text: 'Agent API, A2A und MCP für eigene Anbindungen' },
    ],
}
