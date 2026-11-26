# Expressionismus-Check: Lyrik 1910–1915

Web-App mit 30 Multiple-Choice-Aufgaben zu den sechs Textblättern „Expressionistische Lyrik“ (van Hoddis, Lichtenstein, Benn, Stadler, Wolfenstein, Stramm) und zum Schaubild „Themenkreise“. Sie funktioniert genau wie die App zur „Verwandlung“:

- **Üben:** „Durchmischen“ stellt 12 Aufgaben aus allen Gedichten zusammen (oder 6 aus einem Themenbereich). Nach dem Auswerten gibt es Notenpunkte und zu jedem Fehler eine Erklärung mit Versangabe.
- **Prüfung:** Die Lehrkraft legt eine Prüfung an (Standard 12 Aufgaben) und nennt den Code. Jede Person bekommt eine **Prüfungsnummer** statt eines Namens. Mit Warteraum, Zeitlimit, Notenpunkten 0–15, Korrektur nach der Abgabe und CSV-Export.

## Aufgabenpool

| Themenbereich | Gedichte | AFB I | AFB II | AFB III |
|---|---|---|---|---|
| 1 Untergang und Zerfall | van Hoddis „Weltende“, Lichtenstein „Die Dämmerung“ | 6 | 3 | 1 |
| 2 Hässlichkeit und Aufbruch | Benn „Schöne Jugend“, Stadler „Form ist Wollust“ | 6 | 3 | 1 |
| 3 Großstadt und Krieg | Wolfenstein „Städter“, Stramm „Patrouille“ / „Sturmangriff“ | 6 | 3 | 1 |

Jede Ziehung hält das Verhältnis 60/30/10 ein: bei 12 Aufgaben 7 × AFB I, 4 × AFB II, 1 × AFB III, je 4 pro Themenbereich. Formate: Kprim, Mehrfachauswahl mit unbekannter Anzahl richtiger Antworten, Reihenfolge und Zuordnung. Alle Fragen und Erklärungen stützen sich nur auf die Textblätter, den Erwartungshorizont und das Schaubild.

Alle Aufgaben mit Lösungen stehen in `Aufgabenpool_mit_Loesungen.html` (im Browser öffnen, druckbar) und in der App unter „Aufgabenpool“.

## Online stellen (GitHub + Render)

1. Den Inhalt dieses Ordners in ein **eigenes** GitHub-Repository hochladen (nicht in das Repository der „Verwandlung“).
2. Auf render.com „New“ → „Web Service“ → Repository wählen.
3. Build Command: `npm install`, Start Command: `node server.js`, Plan „Free“. Unter „Environment“ die Variable `LEHRER_PASSWORT` anlegen.
4. Nach ca. 2 Minuten ist die App unter einer Adresse wie `https://expressionismus-xyz.onrender.com` erreichbar.

Wie bei der anderen App gilt: Der Gratis-Dienst schläft nach 15 Minuten ein (vor der Stunde einmal aufrufen), und nach einem Neustart sind gespeicherte Prüfungen weg. Deshalb die Ergebnisse direkt nach der Prüfung als CSV herunterladen.

Lokal: `node server.js` im Ordner starten und `http://localhost:3000` öffnen (Node.js ab Version 18, keine Pakete nötig).

## Anpassen

Aufgaben stehen in `fragen.js` (Felder `kap` = Themenbereich 1–3, `afb`, `typ`, `text` = Gedicht, `frage`, `items` mit `t`/`ok`/`why`). Ablauf einer Prüfung, Datenschutz und Technik sind identisch mit der App zur „Verwandlung“; Details stehen in deren LIESMICH.
