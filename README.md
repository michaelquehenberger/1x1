# ⚽ 1x1 Champions Arena

Ein Fußball-Lernspiel für das kleine Einmaleins (2. Klasse Volksschule) – für Ilian, Johan und Helena, allein oder gemeinsam.

## ▶️ Jetzt spielen

**👉 [Spiel im Browser öffnen](https://michaelquehenberger.github.io/1x1/)**

Das Spiel läuft direkt im Browser, auf PC, Tablet und Handy. Man braucht keine Installation und kein Konto.

> Der Link funktioniert, sobald GitHub Pages eingeschaltet ist (siehe [unten](#-online-stellen-github-pages)).

### 📱 Als App aufs iPad / iPhone

1. Den Spiel-Link in **Safari** öffnen.
2. Auf **Teilen** (Viereck mit Pfeil) tippen → **„Zum Home-Bildschirm“**.
3. Das Spiel hat jetzt ein eigenes App-Symbol, startet im Vollbild und **funktioniert auch ohne Internet** (z.B. im Auto oder im Urlaub), sobald es einmal online geöffnet wurde.

Auf Android: Link in Chrome öffnen → Menü ⋮ → **„App installieren“** bzw. **„Zum Startbildschirm hinzufügen“**.

## 🎨 Design

Farben, Schrift, Rundungen und Abstände folgen dem Design System **„HIG Stil“** (inoffiziell nach den Apple Human Interface Guidelines): neutrale Flächen, **Blau** als Akzent für alles Antippbare, **Grün / Rot / Orange** nur für Zustände (richtig, falsch, Warnung), Systemschrift (SF Pro auf Apple-Geräten). Hell- und Dunkelmodus werden automatisch nach der Geräteeinstellung gewählt. Alle Texte erreichen in beiden Modi die empfohlenen Kontraste.

Die Farbwerte stehen gesammelt am Anfang von [`index.html`](index.html) im Block `:root` (Dunkelmodus darunter).

## 🎮 So wird gespielt

1. **Wer spielt mit?** Ilian 🔵, Johan 🔴 und/oder Helena 🟣 mit **➕ Mitspielen** auswählen. Es können 1, 2 oder alle 3 Kinder spielen.
   - **👕 Trikot & Nummer:** Jedes Kind hat ein Trikot in seiner Farbe mit Wunschnummer.
   - **📷 Foto:** Statt des Trikots kann ein eigenes Foto gewählt werden.
   - **📒 Album:** Zeigt die gesammelten Sticker.
   - **Kapitän:** Jedes Kind wählt seinen Lieblingsstar.
2. **Was üben wir?** ⚽ 1x1-Training, 🕐 [Uhr-Training](#-uhr-training) oder 📝 [Lernwörter](#-lernwörter).
3. **Schwierigkeitsstufe wählen:**

   | Stufe | Einmaleins-Reihen | Freischalten |
   |---|---|---|
   | 🥉 Rookie | 1er, 2er, 5er, 10er | von Anfang an offen |
   | 🥈 Profi | 1er, 2er, 3er, 4er, 5er, 10er | 2× Rookie geschafft |
   | 🥇 Weltmeister | 2er bis 10er (alle Reihen) | 2× Profi geschafft |
   | 🎯 Eigene Reihen | selbst auswählen, z.B. nur 7er und 8er | immer offen – Training ohne Sterne |

   **🎯 Eigene Reihen:** Die gewünschten Malreihen (1er bis 10er) antippen, mit **Alle** oder **Kernreihen 2 · 5 · 10** geht es schneller. Gilt für Malnehmen, Teilen und Textaufgaben. Das ist reines Training: Es zählt für die Übersicht im Eltern-Bereich und die Übungsliste, bringt aber keine Sterne – damit die Stufen weiterhin fair freigespielt werden.

   **⭐ Geschafft** = mindestens 7 von 10 Aufgaben richtig (im Team-Pokal: ca. 7 von 10 Schüssen sind Tore, also z.B. 10 Tore in höchstens 15 Versuchen).
   Jedes Kind sammelt **eigene Sterne**. Spielen mehrere Kinder zusammen, ist eine Stufe nur wählbar, wenn **alle** sie schon freigespielt haben. Gesperrte Stufen zeigen 🔒 und wie viele Sterne noch fehlen.
4. **Spielmodus wählen:**
   - 🎯 **Solo-Training** (1 Kind): 10 Schüsse – schaffst du 7?
   - ⚔️ **Elfmeter-Duell** (2–3 Kinder): Alle schießen abwechselnd, jedes Kind hat 10 Schüsse. Wer mehr Tore hat, gewinnt den Pokal.
   - 🤝 **Team-Pokal** (2–3 Kinder): Gemeinsam 5 Tore pro Kind schießen (2 Kinder = 10 Tore, 3 Kinder = 15 Tore).
5. **Aufgabenart wählen:**
   - ✖️ **Malnehmen:** z.B. `4 × 5 = ?`
   - ➗ **Teilen:** die Umkehraufgabe, z.B. `20 : 4 = ?`
   - ❓ **Platzhalter:** der fehlende Faktor, z.B. `4 × ? = 20` oder `? × 5 = 20`
   - 📖 **Textaufgaben:** kurze Fußball-Rechengeschichten zum Malnehmen und Teilen (Sticker, Fanbus, Torwand, Pizza nach dem Sieg …). Die Zahlen sind **gelb markiert**. Ein **Bild** zeigt die Aufgabe, z.B. 4 Kästchen mit je 5 ⚽. Beim Teilen liegt zuerst alles auf einem Haufen und wird nach der Antwort aufgeteilt. Mit **🔊 Vorlesen** liest der Browser die Geschichte vor. Danach erscheint die passende Rechnung (`📝 4 × 5 = 20`).
   - 🎲 **Gemischt:** alles durcheinander.
6. **Zeit wählen:**
   - 😌 **Ohne Timer:** in Ruhe nachdenken.
   - ⏱️ **Mit Timer:** **10 Sekunden** für Rechenaufgaben, **15 Sekunden** für Textaufgaben. Ein Balken läuft ab und wird in den letzten 3 Sekunden rot (mit Ticken). Ist die Zeit um, zählt der Schuss als gehalten. **Während des Vorlesens bleibt der Timer stehen.**
7. **Antworten wählen:**
   - 👆 **Auswählen:** 4 Antworten zur Wahl. Die falschen Antworten sind typische Fehler (Nachbarzahlen aus derselben Reihe) – Raten hilft nicht.
   - ⌨️ **Eintippen:** Zahlenfeld zum Eintippen – schwerer. Am Computer geht auch die Tastatur.
8. **ANPFIFF!** drücken.
   - Richtig: Der Ball fliegt ins Tor, großes **TOOOR!**, Konfetti, Jubel. Mehrere Treffer hintereinander geben eine **🔥 Serie**.
   - Falsch: Der Tormann hält 🧤, die richtige Lösung wird angezeigt.
9. Am Ende gibt es Sterne ⭐, einen **🎁 Sticker** fürs Album und evtl. eine neu freigeschaltete Stufe 🔓.

## 🕐 Uhr-Training

Im Startbildschirm bei **„Was üben wir?“** auf **🕐 Uhr-Training** tippen. Das Ziffernblatt ist die **„Uhr von Messi“, „Uhr von Ronaldo“** usw. – in der Farbe des Kindes und mit dem Namen seines Kapitäns. Der kleine Zeiger (Stunden) ist **rot**, der große Zeiger (Minuten) **blau**.

**Uhr-Stufen:**

| Stufe | Was geübt wird |
|---|---|
| 🕐 Volle Stunden | 7 Uhr, 3 Uhr … |
| 🕧 Halbe Stunden | dazu halb 8, halb 4 … |
| 🌙 24-Stunden-Uhr | 7:00 in der Früh oder 19:00 am Abend – mit Hinweis auf die Tageszeit (🌅 früh, ☀️ Mittag, 🌤️ Nachmittag, 🌆 Abend, 🌙 Nacht) |

**Uhr-Aufgaben:**
- 👀 **Ablesen & antippen:** Die Uhr zeigt eine Zeit, aus 4 Antworten die richtige wählen (z.B. „halb 8“ oder „7:30“, bei der 24-Stunden-Uhr „19:30“). Die falschen Antworten sind typische Fehler, z.B. „halb 7“ statt „halb 8“ oder 07:30 statt 19:30.
- ✏️ **Ablesen & hinschreiben:** Die Uhrzeit mit dem Zahlenfeld eintippen (Stunden : Minuten). Bei der normalen Uhr zählt 7:30 und 19:30.
- 👆 **Zeiger stellen:** Die Uhr selbst einstellen – erst den kleinen Zeiger, dann den großen Zeiger auf eine Zahl tippen, dann **✔ Fertig**. Bei einem Fehler springt die Uhr auf die richtige Zeit.
- 🎲 **Gemischt:** alles durcheinander.

Spielmodi, Timer (Antippen 10 s, Hinschreiben/Stellen 15 s), Torjubel, Sterne und Sticker funktionieren wie beim 1x1. Uhr-Sterne erscheinen als 🕐 auf der Spielerkarte, im Eltern-Bereich steht die Trefferquote bei der Uhr.

## 📝 Lernwörter

Im Startbildschirm bei **„Was üben wir?“** auf **📝 Lernwörter** tippen.

**Welche Lernwörter?** Die Wörter sind in drei Abschnitte gegliedert:
- **1. Klasse** – alle 32 Wortgruppen als ein Paket („1. Klasse komplett“, 139 Wörter) zum Auffrischen.
- **2. Klasse – Arbeitsheft (blaue Kästchen)** – Gruppen 1–15, jede mit ihrem Thema (z.B. „9 · nn / ll / ss“, „13 · -d / -g“).
- **2. Klasse – Lernwörter-Heft** – Gruppen 1–30.

Jede Gruppe lässt sich einzeln antippen; „Alle“ und „Keine“ wählen einen ganzen Abschnitt. Vorausgewählt sind die aktuellen Gruppen (Arbeitsheft 9, 10, 11 und Heft 8).

**Übungen:**
- 🔠 **Groß oder klein?** – zwei Schreibweisen, die richtige antippen. Das Wort wird vorgelesen.
- 🔍 **Besonderheit finden** – an der kniffligen Stelle ist eine Lücke, z.B. „Zu_er“ → **ck** oder k, „L_be“ → **ie** oder i, „Hun_“ → **d** oder t, „U_r“ → **h** oder nichts.
- ✅ **Welches Wort stimmt?** – vier Schreibweisen, nur eine ist richtig (z.B. Korb / Korp / korb).
- 🧩 **Buchstabensalat** – die Buchstaben des Wortes sind durcheinander und werden in der richtigen Reihenfolge angetippt (⌫ nimmt den letzten wieder weg).
- ✏️ **Merkwort schreiben** – das Wort wird 4 Sekunden gezeigt und vorgelesen, dann verschwindet es und wird selbst eingetippt (Groß-/Kleinschreibung zählt).
- 🎧 **Hördiktat** – das Wort wird nur vorgelesen (nicht gezeigt) und selbst eingetippt.
- 🎲 **Gemischt** – alles durcheinander.

**Besonderheit:** Auf Wunsch nur eine Rechtschreib-Besonderheit üben: langes i (ie), ck oder k, tz oder z, b/p · d/t · g/k, s · ss · ß, Dehnungs-h, ä/e · äu/eu, Ö · Ü, C · Qu · X · Y, -en · -el · -er, doppelter Mitlaut, v oder f, st/sp. Angeboten werden nur Besonderheiten, die in den gewählten Listen vorkommen.

Nach jeder Antwort erscheint ein **💡 Merk-Tipp** (z.B. „Verlängern: Hun-de → d“). Falsch geschriebene Wörter kommen in den nächsten Spielen öfter wieder. Sterne, Sticker, Spielmodi und Timer (Antippen 12 s, Schreiben 30 s) funktionieren wie beim 1x1.

**Wörter eintragen:** Eltern-Bereich → **📝 Lernwörter bearbeiten**. Format:

```
## 2. Klasse – Arbeitsheft (blaue Kästchen)
# 16 · ck / tz *
der Zu[ck]er, die Ka[tz]e
ba[ck]en – er bä[ck]t
sie {fr[eu]t} sich
```

- `## Name` beginnt einen Abschnitt, `# Name` eine Wortgruppe; ein `*` am Ende wählt sie automatisch aus.
- Wörter mit Komma oder „–“ trennen, genau so geschrieben, wie es richtig ist.
- Die knifflige Stelle steht in eckigen Klammern `[ ]`; ohne Klammern sucht das Spiel sie selbst.
- Begleitwörter davor (der/die/das, er/sie/es, am …) werden als Hinweis angezeigt, z.B. „sie i_t“. Mit `{ }` lässt sich das geübte Wort festlegen, wenn danach noch etwas steht („sie {freut} sich“).

Die so eingetragenen Wörter gelten nur auf diesem Gerät. Die mitgelieferten Listen stehen in [`index.html`](index.html) bei `DEFAULT_WORD_TEXT` – dort neue Gruppen ergänzen, damit sie auf allen Geräten erscheinen.

**🎲 Abwechslung:** Bei „Gemischt“ kommen die Übungsarten reihum in zufälliger Reihenfolge dran – nie zweimal dieselbe Art hintereinander. Lernwörter werden wie ein Kartenstapel gezogen: Jedes Wort kommt einmal dran, bevor sich eines wiederholt. Beim 1x1 und bei der Uhr kommt dieselbe Aufgabe nicht kurz hintereinander. Rechengeschichten und Torjubel-Sprüche wechseln ebenfalls reihum.

**🔁 Knifflige Aufgaben kommen wieder:** Was ein Kind falsch beantwortet, kommt in den nächsten Spielen öfter dran (markiert mit „🔁 Übungsaufgabe“), bis es zweimal richtig gelöst wurde.

**🔊 Ton:** Pfiff, Torjubel und „Ohhh“ beim Gehalten. Mit dem Lautsprecher-Knopf oben rechts ein- und ausschaltbar.

### 🔇 Kein Ton beim Vorlesen?

Im Eltern-Bereich gibt es **🔊 Vorlesen testen** – der Knopf zeigt, ob das Gerät vorliest und welche Stimme es verwendet. Hört man nichts, liegt es meist an einem dieser Punkte (iPad/iPhone):

1. **Lautlos-Modus:** Im Kontrollzentrum (vom oberen rechten Rand nach unten wischen) die **Glocke** prüfen bzw. bei älteren Geräten den **Seitenschalter**. Ab iPadOS 17 spielt das Spiel auch im Lautlos-Modus Ton ab; bei älteren Versionen bleiben Webseiten im Lautlos-Modus stumm.
2. **Lautstärke** hochdrehen – während das Spiel offen ist.
3. **Bluetooth-Kopfhörer oder -Lautsprecher**, die noch verbunden sind, bekommen den Ton.
4. **Deutsche Stimme fehlt:** Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → **Deutsch** → eine Stimme (z.B. „Anna“) laden. Danach die App einmal ganz schließen und neu öffnen.

Bleibt das Vorlesen stumm, zeigt das Hördiktat das Wort kurz an, damit die Übung trotzdem klappt, und „Gemischt“ lässt das Hördiktat weg.

### ☁️ Familienkonto (Fortschritt auf allen Geräten)

Mit dem Familienkonto bleiben Sterne, Sticker, Lern-Statistik, Übungslisten, Einstellungen und eigene Lernwörter auf allen Geräten gleich. Angemeldet wird **einmal pro Gerät** im Eltern-Bereich (☁️ Familienkonto); danach wird nach jedem Spiel, beim Öffnen der App und sobald wieder Internet da ist automatisch abgeglichen. Offline weiterspielen geht immer – Stände von mehreren Geräten werden zusammengeführt (Sterne und Sticker: der höhere Stand zählt). **Fotos bleiben nur auf dem jeweiligen Gerät.** „Fortschritt zurücksetzen“ gilt bei angemeldeten Geräten für alle Geräte.

Unter dem ANPFIFF-Knopf zeigt ein kleiner Hinweis, ob gespeichert wurde („☁️ Im Familienkonto gespeichert · 14:32“).

#### Familienkonto einrichten (einmalig, ca. 10 Minuten)

Ausführliche Anleitung mit Erklärungen zum Ausdrucken: [`docs/Familienkonto-Anleitung.pdf`](docs/Familienkonto-Anleitung.pdf)

Gespeichert wird bei [Supabase](https://supabase.com) (kostenloser Tarif, Server in Frankfurt).

1. Auf https://supabase.com mit „Start your project“ ein kostenloses Konto anlegen.
2. **New project**: Name z.B. `1x1-arena`, ein Datenbank-Passwort vergeben (wird später nicht gebraucht), **Region: Central EU (Frankfurt)**. Ein bis zwei Minuten warten.
3. Links **SQL Editor** → **New query** → den folgenden Text einfügen → **Run**:

   ```sql
   create table public.family_data (
     user_id uuid primary key references auth.users (id) on delete cascade,
     data jsonb not null default '{}'::jsonb,
     updated_at timestamptz not null default now()
   );

   alter table public.family_data enable row level security;

   create policy "Familie liest eigene Daten" on public.family_data
     for select to authenticated using (auth.uid() = user_id);
   create policy "Familie legt eigene Daten an" on public.family_data
     for insert to authenticated with check (auth.uid() = user_id);
   create policy "Familie ändert eigene Daten" on public.family_data
     for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

   grant select, insert, update on public.family_data to authenticated;
   ```

4. Links **Authentication** → **Users** → **Add user** → **Create new user**: E-Mail und ein Passwort fürs Familienkonto eintragen, **„Auto Confirm User“ anhaken** → **Create user**.
5. **Authentication** → **Sign In / Providers** (bzw. Settings) → **„Allow new users to sign up“ ausschalten**. So kann sich niemand sonst ein Konto anlegen.
6. **Project Settings** → **API** (bzw. **Data API** / **API Keys**): die **Project URL** (`https://….supabase.co`) und den **anon / publishable key** kopieren. **Nicht** den `service_role`/secret key!
7. Die beiden Werte in [`index.html`](index.html) bei `CLOUD_URL` und `CLOUD_KEY` eintragen (oder an Claude schicken). Der anon-Schlüssel darf öffentlich sein – die Regeln aus Schritt 3 erlauben jedem Konto nur seine eigenen Daten.
8. Am iPad: Spiel öffnen → Eltern-Bereich → ☁️ Familienkonto → mit E-Mail und Passwort aus Schritt 4 anmelden. Auf jedem weiteren Gerät genauso.

Hinweis: Supabase pausiert kostenlose Projekte nach etwa einer Woche ganz ohne Nutzung. Dann einfach auf supabase.com einloggen und das Projekt mit „Restore“ wieder aufwecken – die Daten bleiben erhalten.

### 💾 Was wird gespeichert?

Sterne, Sticker, Lern-Statistik, Fotos und die letzte Auswahl werden im Browser auf dem Gerät gespeichert – mit dem [Familienkonto](#️-familienkonto-fortschritt-auf-allen-geräten) zusätzlich online (außer Fotos). Die Fotos werden **nicht** hochgeladen und landen nicht auf GitHub. Ohne Familienkonto beginnt man auf einem anderen Gerät (oder in einem privaten Browserfenster) wieder bei null.

### ⚙️ Eltern-Bereich

Ganz unten im Startbildschirm:
- **Übersicht pro Kind:** Wie viel Prozent jeder 1x1-Reihe richtig gelöst wurden (🟢 sitzt, 🟡 fast, 🔴 üben) und welche Aufgaben gerade geübt werden.
- **🔓 Alle Stufen freischalten** – z.B. wenn ein Kind schon alles kann.
- **🗑️ Fortschritt zurücksetzen** – löscht Sterne, Sticker und Statistik.
- **🔄 Neueste Version laden** – leert den Offline-Speicher und lädt das Spiel neu (Sterne, Fotos und Sticker bleiben erhalten). Hilfreich, falls das Spiel hängt oder eine ältere Version zeigt.

## 🌐 Online stellen (GitHub Pages)

Einmalig einrichten, damit der Link oben funktioniert:

1. Im Repository auf **Settings → Pages** gehen ([direkt hier](https://github.com/michaelquehenberger/1x1/settings/pages)).
2. Bei **Source** „Deploy from a branch“ wählen.
3. Branch **`main`** und Ordner **`/ (root)`** auswählen und auf **Save** klicken.
4. Nach 1–2 Minuten ist das Spiel unter https://michaelquehenberger.github.io/1x1/ erreichbar.

## 🛠️ Anpassen

Das Spiel steckt in [`index.html`](index.html):

- **Kinder, Farben, Nummern & Fußballstars:** in der Liste `PLAYERS`.
- **Textaufgaben:** in `MUL_STORIES` (Malnehmen) und `DIV_STORIES` (Teilen) neue Geschichten ergänzen.
- **Sticker:** in der Liste `STICKERS`.
- **Lernwörter:** mitgelieferte Listen in `DEFAULT_WORD_TEXT`, Merk-Tipps in `WORD_CATS`, Schreibvarianten in `ALT`.
- **Uhr:** Stufen in `CLOCK_LEVELS`, Tageszeiten und Aktivitäten in `dayPart()`, Timer in `TIME_CLOCK_READ` / `TIME_CLOCK_WORK`.
- **Reihen pro Stufe:** in der Funktion `getAllowedTables()`.
- **Regeln:** `WINS_TO_UNLOCK` (Sterne bis zur nächsten Stufe, Standard 2), `PASS_CORRECT` (richtige Antworten für einen Stern, Standard 7), `SHOTS_PER_PLAYER` (Standard 10), `COOP_GOALS_PER_PLAYER` (Standard 5), `TIME_CALC` / `TIME_STORY` (Timer-Sekunden, Standard 10 / 15), `REVIEW_CHANCE` (wie oft knifflige Aufgaben wiederkommen, Standard 40 %).

Weitere Dateien: [`manifest.webmanifest`](manifest.webmanifest) und [`sw.js`](sw.js) machen das Spiel zur App mit Offline-Modus, in [`icons/`](icons) liegt das App-Symbol. Nach Änderungen an den Dateien in `sw.js` die Versionsnummer bei `CACHE` erhöhen.

## 🔗 Links

- Repository: https://github.com/michaelquehenberger/1x1
- Spiel online: https://michaelquehenberger.github.io/1x1/
- Hilfe zu GitHub Pages: https://docs.github.com/de/pages/getting-started-with-github-pages
