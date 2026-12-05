# twentyfirst

Sötét, viharos hangulatú, reszponzív meglepetés-visszaszámláló oldal.

## Tartalom
- `index.html` – oldal szerkezete
- `styles.css` – teljes megjelenés és reszponzív stílusok
- `script.js` – visszaszámláló és opcionális zene
- `assets/` – ide kerül a videó és később a zene

## Háttérvideó hozzáadása
Másold a saját, jogtisztán használható MP4 videódat ide:
`assets/storm-mountains.mp4`

A videó legyen lehetőleg fekvő (16:9), sötét tónusú, és hang nélküli is megfelelő, mert a háttérvideó némítva fut. Ha a fájl hiányzik, a sötét, stilizált hegyes háttér jelenik meg.

## Zene hozzáadása később
1. Hozz létre egy `assets/music/` mappát.
2. Másold bele az MP3 fájlokat.
3. A `script.js` fájlban keresd meg a `const MUSIC_FILES = [];` sort.
4. Például így módosítsd:
   `const MUSIC_FILES = ["assets/music/song-one.mp3", "assets/music/song-two.mp3"];`
5. Mentsd el, majd töltsd fel újra a fájlokat.

A böngészők a hangot csak felhasználói kattintás után engedik elindítani; ezért van a jobb alsó hangkapcsoló.

## Visszaszámlálás dátuma
A célidő jelenleg: **2026. december 8. 23:30, magyar idő szerint**.
A `script.js` fájlban módosítható a `TARGET_DATE` értéke. A dátum explicit `+01:00` időzónát használ, mert Magyarországon decemberben CET van.

## Ingyenes publikálás Cloudflare Pages-en
1. Hozz létre egy GitHub-fiókot, ha még nincs.
2. Hozz létre egy új repository-t, például `twentyfirst`.
3. Töltsd fel a ZIP kibontott tartalmát (az `index.html` közvetlenül a repository gyökerében legyen).
4. Lépj be a Cloudflare Dashboardba: https://dash.cloudflare.com/
5. Válaszd: Workers & Pages → Create → Pages → Connect to Git.
6. Válaszd ki a `twentyfirst` repository-t.
7. Framework preset: **None**.
8. Build command: hagyd üresen.
9. Build output directory: `/` vagy `.` (a felületen felajánlott gyökérkönyvtár).
10. Deploy.

A Cloudflare egy `*.pages.dev` címet ad. A Pages ingyenes csomagjának aktuális korlátait és feltételeit publikálás előtt ellenőrizd a Cloudflare oldalán.

## Megjegyzés
A videó és a zene nincs beágyazva a csomagba; ezeket te adod majd hozzá. A projekt jelenleg nem használ külső hirdetési vagy analitikai szolgáltatást.
