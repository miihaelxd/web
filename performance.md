# Suorituskyky

## Etusivu (index.html)

Mittausolosuhteet: Chrome incognito, Disable cache, Slow 4G, Lighthouse Mobile, GitHub Pages -osoite.

| | Ennen | Jälkeen |
|---|---|---|
| Siirretty | 1,8 kt | XX kt |
| Pyynnöt | 2 | XX |
| Lighthouse perf. | 100 | XX |
| LCP | 1,4 s | XX s |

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