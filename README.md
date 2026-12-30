# Domvesta-Website

Quellcode von [domvesta.de](https://domvesta.de). Die Website liegt vollständig in diesem Repository und wird über GitHub Pages veröffentlicht.

**Wichtig:** Alles, was in den Branch `main` gelangt, ist wenige Minuten später live. Eine separate Testseite gibt es nicht.

## Änderungen mit ChatGPT

Am besten eignet sich Codex, der Programmier-Agent von ChatGPT. Er arbeitet direkt in diesem Repository, wenn es mit GitHub verbunden ist, und liest die Regeln in [`AGENTS.md`](AGENTS.md) automatisch. Ein normaler ChatGPT-Chat kennt diese Regeln nicht.

1. **Änderung beschreiben.** Je genauer, desto besser: Seite, Stelle, alter Text, neuer Text.
   > Auf der Seite für Hausverwaltungen: Ersetze in den häufigen Fragen die Antwort auf „Müssen alle Liegenschaften gleichzeitig wechseln?“ durch folgenden Text: …
2. **Pull Request erstellen lassen.** Das ist ein Änderungsvorschlag. Er ist noch nicht live.
3. **Prüfen.** Auf GitHub zeigt der Reiter „Files changed“, was sich ändert. Bei sichtbaren Änderungen Screenshots für Handy und Desktop verlangen oder die Seite lokal ansehen (siehe unten).
4. **Veröffentlichen.** Wenn im Pull Request die automatische Prüfung grün ist, dort auf „Merge pull request“ klicken. Bei einem roten Kreuz erst Codex den Fehler beheben lassen.
5. **Kontrollieren.** Im Reiter „Actions“ erscheint nach wenigen Minuten ein grüner Haken. Danach domvesta.de neu laden. Bis die neue Version überall erscheint, kann es etwa 10 Minuten dauern.

Lieber mehrere kleine Änderungen nacheinander als eine große. So lässt sich jede einzeln prüfen und zurücknehmen.

## Etwas ist schiefgegangen

- **Änderung zurücknehmen:** Den gemergten Pull Request auf GitHub öffnen, auf „Revert“ klicken und den neuen Pull Request mergen. Danach ist der vorherige Stand wieder live.
- **Rotes Kreuz unter „Actions“:** Die Veröffentlichung ist fehlgeschlagen, die bisherige Version bleibt online. Die Fehlermeldung kopieren und an Codex geben.

## Vorsicht bei

- **Impressum und Datenschutz:** Änderungen rechtlich prüfen lassen.
- **Neuen Diensten** wie Statistik, Karten, Videos, Chat oder Formularen: Sie betreffen meist auch die Datenschutzerklärung.
- **Vertraulichem:** Das Repository ist öffentlich. Keine Passwörter, Kundendaten oder internen Notizen ablegen.
- **`public/CNAME` und den Einstellungen unter „Pages“:** Daran hängt die Domain.

## Wo steht was?

| Inhalt | Datei |
|---|---|
| E-Mail, Telefon, WhatsApp, Calendly-Link, Angaben fürs Impressum | `src/data/site.ts` |
| Texte für Hausverwaltungen und Gewerbe, häufige Fragen, Kundenstimmen | `src/data/audiences.ts` |
| Gemeinsame Texte beider Seiten | `src/components/AudiencePage.astro` |
| Startseite | `src/pages/index.astro` |
| Impressum und Datenschutzerklärung | `src/components/legal/` |
| Bilder | `public/` |

Hintergrund zu Angebot, Zielgruppen und Ton steht in [`PRODUCT.md`](PRODUCT.md), zur Gestaltung in [`DESIGN.md`](DESIGN.md).

## Lokal ansehen

Voraussetzung: [Node.js](https://nodejs.org) ab Version 22.12.

```sh
npm install
npm run dev
```

Die Website läuft dann unter http://localhost:4321. Vor dem Veröffentlichen prüfen `npm run check` und `npm run build`, ob alles fehlerfrei ist.
