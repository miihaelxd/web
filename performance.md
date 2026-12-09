# Suorituskyky

## Etusivu (index.html)

Mittausolosuhteet: Chrome incognito, Disable cache, Slow 4G, Lighthouse Mobile, GitHub Pages -osoite.

| | Ennen | Jälkeen |
|---|---|---|
| Siirretty | 1,8 kt | 11,2 kt |
| Pyynnöt | 2 | 5 |
| Lighthouse perf. | 100 | 100 |
| LCP | 1,4 s | 1,4 s |

## Mitä muutin
- index.html: seuraava ottelu haetaan nyt API:sta uudella index.js-tiedostolla. Vanha käsin kirjoitettu päivämäärä on poistettu, ja varasisältö näkyy, jos JavaScript tai API ei toimi.
- listing.html: lisäsin varasisällön ja piilotin suodatinlomakkeen. JavaScript tuo lomakkeen näkyviin vasta kun se toimii.
- listing.js: varasisältö poistuu, kun ottelut on ladattu.
- contact.html: lisäsin sähköpostin toiseksi tavaksi ilmoittautua ja defer script-riville.
- style.css: lisäsin prefers-reduced-motion-säännön.

## Mitä huomasin
- Sivusto oli ennen muutoksia hyvin kevyt: kaksi pyyntöä (HTML ja CSS), ei JavaScriptiä, kuvia eikä fontteja.
- Etusivun pyynnöt ja siirretty koko kasvoivat, koska se lataa nyt index.js:n ja hakee ottelut API:sta. Se oli tietoinen valinta, koska vanha käsin kirjoitettu ottelu oli jo mennyt ja johti kävijää harhaan.
- Lighthouse huomautti renderöinnin estävästä CSS-pyynnöstä ja
- Pyyntöjä tuli kolme lisää: index.js ja kaksi API-kutsua (ottelulista haetaan kahdessa sivussa). Siirretty koko kasvoi 1,8 kt:sta 11,2 kt:iin, mutta on yhä reilusti alle 1 Mt.
- Lighthouse-pisteet ja LCP pysyivät samoina (100 ja 1,4 s), koska LCP on sivun otsikkolaatikko, joka piirtyy ennen kuin API-data saapuu. Total Blocking Time nousi 0 ms:stä 30 ms:iin ja CLS 0:sta 0,004:ään, koska sisältö vaihtuu varasisällöstä oikeaan otteluun. Molemmat ovat silti hyvällä tasolla.