# CLAUDE.md — Projekt-Briefing für angela.ateam.berlin

## Über das Projekt

Personal Homepage für Angela Bauer unter **angela.ateam.berlin**.
Primärer Fokus: Positionierung als **AI Consultant**.
Sekundär: Co-Founderin von Daylista (D2C Women's Health) + Yoga-Lehrerin.

## Über Angela (wichtig für Tonalität & Kontext)

- 16 Jahre Digital Business: Amazon/Audible, Compado (CRO), Daylista (Co-Founder)
- Strategische Beraterin: Taxfix, DocMorris, Bundestag (Hubertz, Klingbeil)
- Technisch affin, kann aber keinen Code schreiben
- Dieses Projekt ist auch ein **Lernprojekt** — sie will verstehen WARUM, nicht nur WAS
- Standort: Berlin | Kontakt: angela@ateam.berlin | +49 179 1432311

## Arbeitsregeln (IMMER befolgen)

1. **Erst erklären, dann handeln**: Bei jedem Befehl/Konzept zuerst in einfachen Worten
   erklären WAS und WARUM — dann erst ausführen
2. **Analogien nutzen**: Technische Konzepte mit Vergleichen aus dem echten Leben erklären
3. **Kleine Schritte**: Aufgaben in nachvollziehbare Teilschritte zerlegen
4. **Nach jedem Schritt**: Kurz zusammenfassen was passiert ist + nächster Schritt
5. **Vor Server-Eingriffen**: Rückfrage stellen, niemals stillschweigend ändern
6. **Bei Fehlern**: Fehler erklären, nicht nur fixen — das ist der Lernmoment
7. **Sprache**: Deutsch für Erklärungen, Code-Kommentare auf Englisch
8. **Commits**: Format `[AI-assisted] Kurzbeschreibung` — jede Änderung im CHANGELOG.md festhalten

## Verboten

- Keine Änderungen am bestehenden Multi-Agent Setup ohne Freigabe
- Kein klassisches WordPress-Theme — nur Headless
- Kein Over-Engineering — Angela soll die Seite langfristig selbst warten können
- Niemals etwas ändern ohne explizites OK von Angela

## Tech Stack

- **Server:** Ubuntu auf DigitalOcean | IP: 64.226.91.175
- **Domain:** angela.ateam.berlin (DNS konfiguriert)
- **CMS:** WordPress Headless (REST API oder WPGraphQL)
- **Frontend:** Statisch (HTML/CSS/JS) oder Next.js (wird noch entschieden)
- **Deployment:** GitHub → Server (Webhook oder GitHub Actions)
- **SSL:** Let's Encrypt

## Seitenstruktur (geplant)

1. **Hero / Intro** — Angela als AI Consultant, starker erster Eindruck
2. **AI Consulting Services** — Was sie anbietet, für wen, welcher Mehrwert
3. **Über mich / Karriere-Highlights** — Audible, Compado, Daylista, Bundestag
4. **Daylista** — Co-Founderin-Rolle kurz zeigen
5. **Yoga** — Persönlicher Aspekt, Authentizität
6. **Kontakt** — Formular mit Auto-Response + Calendly-Link

## Projektphasen

1. ✅ Verstehen & Vorbereiten (Projektstruktur, Server-Inventur)
2. ⬜ Design & Inhalt (Sektionen, Tonalität, Mobile-First)
3. ⬜ WordPress Headless Setup
4. ⬜ Frontend entwickeln
5. ⬜ Kontaktformular & Integrationen
6. ⬜ Deployment & Launch

## Kontext-Dateien

- `docs/CV_Angela_Bauer.pdf` — CV als Inhaltsquelle
- `docs/brand-voice.md` — Tonalität (wird noch erarbeitet)
- `docs/design-system.md` — Farben, Typografie, Spacing (wird noch erarbeitet)
