# Sortify

🇩🇪 **Deutsch** | [🇫🇷 Français](README.fr.md) | [🇬🇧 English](README.en.md)

## Projektdokumentation

**Sortify** ist eine Webanwendung zur Verwaltung und Organisation von Aufgaben.

Das Projekt wurde im Rahmen einer Weiterbildung entwickelt. Ziel war es, eine übersichtliche und einfach zu bedienende Anwendung zu erstellen, mit der Aufgaben erstellt, bearbeitet, organisiert und verfolgt werden können.

**Autor:** Roudolf Kouassi

---

## Projektziel

Sortify soll die tägliche Aufgabenverwaltung übersichtlicher machen.

Eine Aufgabe kann folgende Informationen enthalten:

- Titel
- Beschreibung
- Status
- Datum
- Kategorie
- Tags
- zugewiesene Person

Der Benutzer kann Aufgaben verwalten und ihren Bearbeitungsstatus direkt in der Aufgabenliste ändern.

---

## Projektplanung

Das Projekt wurde in sechs Sprints aufgeteilt.

### W1 – Lo-Fi Prototype

Erstellung des ersten Lo-Fi-Prototyps und Planung der grundlegenden Benutzeroberfläche.

### W2 – Hauptseiten Design

Entwicklung und Gestaltung der wichtigsten Seiten und UI-Komponenten.

### W3 – Authentifizierung & Datenbank

Integration der Authentifizierung und Anbindung der PostgreSQL-Datenbank mit Prisma.

### W4 – Haupt-CRUD-Funktionen

Umsetzung der grundlegenden CRUD-Funktionen:

- Create – Aufgaben erstellen
- Read – Aufgaben anzeigen
- Update – Aufgaben bearbeiten
- Delete – Aufgaben löschen

### W5 – Eigene Vertiefung

Erweiterung des Projekts unter anderem durch:

- Dark Mode / Light Mode
- Mehrsprachigkeit
- Kategorien
- Tags
- Suche
- Filter
- animierte Task Card
- verbesserte Statusanzeige

### W6 – Dokumentation & Präsentation

Erstellung der Projektdokumentation und Vorbereitung der Präsentation.

---

## Hauptfunktionen

### Aufgabenverwaltung

Aufgaben können:

- erstellt
- angezeigt
- bearbeitet
- gelöscht

werden.

### Statusverwaltung

Jede Aufgabe kann einen der folgenden Status haben:

- **Offen**
- **In Arbeit**
- **Erledigt**

Der Status kann direkt in der Aufgabenliste geändert werden.

Die Änderung wird in der Datenbank gespeichert und bleibt auch nach einem Reload der Seite erhalten.

### Kategorien

Aufgaben können verschiedenen Kategorien zugeordnet werden.

Die Kategorien werden abhängig von der ausgewählten Sprache angezeigt.

### Tags

Tags ermöglichen eine zusätzliche Organisation und Kennzeichnung der Aufgaben.

### Suche und Filter

Die Aufgaben können über die Suche schneller gefunden und über verschiedene Filter eingegrenzt werden.

### Datum und Zuweisung

In der Aufgabenliste werden wichtige Informationen wie Datum und zugewiesene Person direkt angezeigt.

---

## Mehrsprachigkeit

Sortify unterstützt drei Sprachen:

- Deutsch
- Französisch
- Englisch

Die Benutzeroberfläche kann über den Language Switcher gewechselt werden.

Auch die Kategorien werden entsprechend der ausgewählten Sprache angezeigt.

---

## Dark Mode / Light Mode

Sortify unterstützt einen Light Mode und einen Dark Mode.

Der Benutzer kann das Erscheinungsbild über den Theme Toggle wechseln.

---

## Authentifizierung

Für die Benutzeranmeldung wird **NextAuth** verwendet.

Die Authentifizierung ermöglicht einen geschützten Zugriff auf die Anwendung.

Die Benutzerverwaltung ist mit der Prisma-Datenbank verbunden.

---

## Technischer Aufbau

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend / Datenzugriff

- Next.js Server Actions
- Prisma ORM
- PostgreSQL

### Authentifizierung

- NextAuth
- Prisma Adapter
- Argon2

### Internationalisierung

- next-intl

### Weitere Technologien

- Git
- GitHub
- Vercel

---

## Verwendete Versionen

- **Next.js:** 16.2.10
- **React:** 19.2.4
- **TypeScript:** 5
- **Prisma:** 6.19.3
- **PostgreSQL**
- **Node.js**

Die genauen Abhängigkeiten befinden sich in der `package.json`.

---

## Datenbank

Für die dauerhafte Speicherung der Aufgaben wird PostgreSQL verwendet.

Prisma dient als ORM und stellt die Verbindung zwischen der Anwendung und der Datenbank her.

Das Datenbankschema befindet sich unter:

`prisma/schema.prisma`

---

## Projektstruktur

Sortify verwendet unter anderem folgende Struktur:

- `app/[locale]/` – Seiten und Layout
- `components/` – wiederverwendbare UI-Komponenten
- `lib/` – Server Actions, Kategorien und Prisma
- `prisma/` – Datenbankschema und Seed
- `package.json` – Abhängigkeiten und npm-Skripte

---

## Lokale Entwicklung

### Voraussetzungen

- Node.js
- npm
- PostgreSQL-Datenbank

### Projekt installieren

`git clone https://github.com/kouassirodolphe53-blip/Sortify.git`

`cd Sortify`

`npm install`

### Umgebungsvariablen

Für die lokale Entwicklung wird eine `.env.local` benötigt.

Benötigt werden unter anderem:

`DATABASE_URL=...`

`AUTH_SECRET=...`

**Wichtig:** Echte Secret-Werte gehören nicht in GitHub oder in diese Dokumentation.

### Entwicklungsserver starten

`npm run dev`

---

## Verfügbare npm-Befehle

- `npm run dev` – Entwicklungsserver
- `npm run build` – Production Build
- `npm run start` – Production Server
- `npm run lint` – Linting

---

## Testing

Getestet wurden unter anderem:

- Login
- Aufgaben erstellen
- Aufgaben anzeigen
- Aufgaben bearbeiten
- Aufgaben löschen
- Status ändern
- Datenpersistenz nach Reload
- Suche
- Filter
- Kategorien
- Sprachwechsel
- Dark Mode / Light Mode
- Production-Version

---

## Feedback und Verbesserungen

Feedback des Dozenten wurde aufgenommen und umgesetzt.

Unter anderem wurden folgende Punkte verbessert:

- Status direkt in der Aufgabenliste änderbar
- kompaktere Statusanzeige
- farbliche Darstellung der Status
- Kalender-Icon für das Datum
- Benutzer-Icon für die Zuweisung
- Entfernung von Testbenutzern
- Entfernung doppelter Testaufgaben
- vollständige Übersetzung der Kategorien für Deutsch, Französisch und Englisch

---

## Deployment

Die fertige Anwendung wurde mit Vercel deployed.

Production:

https://sortify-peach-two.vercel.app

Workflow:

**Git → GitHub → Vercel → Production**

---

## Nicht umgesetzt

### Datei-Upload

Eine Upload-Funktion für Dateien bzw. Bilder wurde getestet und anschließend wieder aus der Anwendung entfernt.

Sie gehört deshalb nicht zur finalen Sortify-Funktionalität.

### Cron Job

Ein Cron Job wurde nicht implementiert und gehört deshalb nicht zur finalen Version.

---

## Herausforderungen

Während der Entwicklung gab es unter anderem folgende Herausforderungen:

- Authentifizierung und Datenbank verbinden
- CRUD-Funktionen umsetzen
- Daten dauerhaft speichern
- Mehrsprachigkeit
- Kategorien übersetzen
- Statusverwaltung
- Light Mode und Dark Mode
- Benutzeroberfläche nach Feedback verbessern

---

## Fazit

Sortify verbindet eine übersichtliche Benutzeroberfläche mit einer funktionierenden Backend- und Datenbankstruktur.

Das Projekt umfasst Authentifizierung, Datenbankanbindung, CRUD-Funktionen, Statusverwaltung, Kategorien, Tags, Suche, Filter, Mehrsprachigkeit und Dark Mode.

Besonders wichtig war die iterative Entwicklung: Funktionen wurden umgesetzt, getestet und anhand von Feedback verbessert.

---

## Autor

**Roudolf Kouassi**

Projekt: **Sortify**
