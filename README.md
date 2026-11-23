# Nasilje nije šala — Prevencija vršnjačkog nasilja

Obrazovna web platforma o vršnjačkom nasilju za učenike, roditelje i nastavnike u Bosni i Hercegovini. Cjelicom na bosanskom jeziku.

## Struktura datoteka

- `index.html` — glavna stranica, svih 13 sekcija
- `styles.css` — dizajn (CSS varijable, responsive, pristupačnost, animacije)
- `script.js` — interaktivnost (kviz, mitovi, checklista, navigacija, reveal animacije)
- `favicon.svg` — ikona stranice
- `robots.txt` — za pretraživače
- `sitemap.xml` — za pretraživače
- `README.md` — ovaj dokument

### `assets/illustrations/` — Custom SVG ilustracije
- `hero-illustration.svg` — studenti se podržavaju jedan drugom
- `physical-bullying.svg` — fizičko nasilje
- `verbal-bullying.svg` — verbalno nasilje
- `social-bullying.svg` — socijalno nasilje
- `cyberbullying.svg` — nasilje na internetu
- `witness-support.svg` — svjedok pruža podršku
- `help-support.svg` — pomoć i podrška
- `positive-message.svg` — pozitivna poruka i prijateljstvo

### `assets/icons/` — SVG ikone
- `shield.svg`, `chat.svg`, `heart.svg`, `phone.svg`, `info.svg`

## Sekcije (13)

1. Hero — Početna
2. Šta je vršnjačko nasilje?
3. Vrste nasilja
4. Kako prepoznati nasilje?
5. Ako doživljavaš nasilje
6. Ako si svjedok nasilja
7. Cyberbullying
8. Gdje potražiti pomoć
9. Interaktivan kviz
10. Mitovi i činjenice
11. Pozitivna poruka
12. O projektu
13. Podnožje

## Kontakt podaci (BiH) — stvarni, verificirani brojevi

- Plavi telefon: 080 05 03 05 — https://plavitelefon.ba
- Policija: 122
- Hitna pomoć: 124
- SOS FBiH: 1264
- SOS RS: 1265
- Centar za sigurni internet: 0800 22 323

## Pokretanje

Otvorite `index.html` u pregledaču. Potreban je internet pristup za Google Fonts.

## Objavljivanje na GitHub Pages

Workflow `.github/workflows/pages.yml` objavljuje statičku stranicu kada se promjene pošalju na granu `main`. U postavkama repozitorija, pod **Settings → Pages**, izaberite **GitHub Actions** kao izvor objave. Status objave i javni URL dostupni su u tabu **Actions**.

Javna stranica: https://ilzeroli.github.io/nasilje-nije-sala/

QR kod za dijeljenje: [`assets/qr-code.svg`](assets/qr-code.svg)

## Pristupačnost

- Skip link za tastaturu
- ARIA oznake na svim sekcijama
- Focus stanja za tastaturu
- `prefers-reduced-motion` podrška
- Semantički HTML5 (`<main>`, `<section>`, `<header>`, `<footer>`, `<nav>`)
- Kontrast boja odgovara pristupačnostnim standardima

## Napomena

Ova stranica je obrazovna, nije savjetodavna služba. Ne prikuplja lične podatke i automatski ne prijavlja nijedan incident.
