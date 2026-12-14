# Vertaiskäytettävyystesti: ocap1jnltq
Testattu: 14.12.2026, PC, Chrome

## 1. Ensivilkaisu
Sivusto mainostaa ja myy lippuja heinäkuussa Alavudella järjestettävään kesäfestivaaliin.

## Tehtävät
2 Käytännöt: tehty, 1:00. Tapahtuman päivämäärät (16.–17.7.2027), esiintyjien kellonajat, katuosoite ja yhteyshenkilö löytyivät sivustolta noin minuutissa.
3 Valitse: ei tehty, 0:30. Klikkasin etusivun "Osta liput lippukumppanilta" -painiketta, mutta se avasi täysin tyhjän valkoisen ruudun, eikä lippujen hintoja tai saatavuutta selvinnyt.
4 Kysy: tehty, 2:00. Syötin virheellisen sähköpostiosoitteen ("dadadadada"), jolloin kenttä korostui punertavalla ja alle tuli selkeä ohjeviesti. Kun korjasin osoitteen, lomake meni läpi ja ilmoitti selvästi, että pyyntö on tallennettu selaimeen.
5 Puhelimella: tehty, 1:00. Sivuston asettelu ja valikot toimivat kapealla ruudulla (375 px) hyvin, ja tapahtuman käytännön tiedot löytyivät helposti. Lisäksi Asetukset-valikosta pystyi suurentamaan tekstin kokoa.

## Löydökset (vakavin ensin)
### 1. Lipunostopainike avaa tyhjän valkoisen sivun (vakavuus 4, heuristiikka 1)
Tehtävässä 3 painoin etusivun "Osta liput lippukumppanilta" -painiketta selvittääkseni lippujen hinnat ja saatavuuden. Linkki vei kuitenkin täysin tyhjälle valkoiselle sivulle ilman mitään ilmoitusta, joten lippujen ostaminen ja hintojen tarkastelu estyi kokonaan.
Ehdotus: Korjaa lippukaupan linkki tai näytä sivustolla lippujen hinnat sekä selkeä ilmoitus, jos lipunmyynti ei ole vielä auennut.

### 2. Osio on otsikoitu hämmentävästi nimellä "ASIAKKAAN TIEDOT" (vakavuus 2, heuristiikka 2)
Tehtävässä 2 etsin festivaalin osoitetta ja päivämääriä. Tiedot löytyivät, mutta osion otsikkona on "ASIAKKAAN TIEDOT" ja sisällä lukee "Tyyppi: Kesäfestivaali". Termit kuulostavat sivuston tekijälle annetulta toimeksiannolta eivätkä festivaalikävijälle suunnatulta kieleltä.
Ehdotus: Vaihda osion otsikoksi esimerkiksi "Tapahtuman tiedot" ja muotoile tekstit festivaalikävijän näkökulmasta.

### 3. Esiintyjäkorttien kuvat puuttuvat ja kortit ovat eri korkuisia (vakavuus 2, heuristiikka 4)
Esiintyjät-näkymässä osassa korteista on paikkamerkkinä pelkkä yksivärinen neliö ja ympyrä, kun taas osasta (esim. Revontuli Liike) kuva puuttuu kokonaan, minkä vuoksi kortit ovat eri korkuisia rivissä.
Ehdotus: Lisää kaikille esiintyjille yhtenäisen kokoiset kuvat tai tasaa korttien korkeus CSS-asettelulla.

## Mikä toimi
- Tapahtuman päivämäärät, osoite ja esiintymisaikataulut (lavat, kellonajat ja kestot) löytyivät selkeästi.
- Yhteydenottolomakkeen virheilmoitus oli erittäin selkeä ja opastava ("Virhe: Sähköpostiosoite ei näytä oikealta. Kokeile muotoa nimi@esimerkki.fi.").
- Lomakkeen lähetyksen jälkeen sivu antoi rehellisen vahvistuksen siitä, mitä tiedoille tapahtui.
- Sivusto skaalautui hyvin kapealle puhelinnäytölle, ja Asetukset-valikosta pystyi suurentamaan tekstin kokoa.
