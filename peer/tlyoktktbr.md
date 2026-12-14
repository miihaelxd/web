# Vertaiskäytettävyystesti: tlyoktktbr
Testattu: 14.12.2026, PC, Chrome

## 1. Ensivilkaisu
Autokoulu, joka tarjoaa ajokorttikursseja Alajärvellä.

## Tehtävät
2 Käytännöt: ei tehty, 2:00. Yhteystiedot löytyivät nopeasti (0:05), mutta tarkkaa osoitetta ja aukioloaikoja ei löytynyt sivustolta lainkaan.
3 Valitse: vaikeuksin, 1:00. Valitsin henkilöautokurssin (B). Hinnat löytyivät, mutta alkamisaikoja ei ollut merkitty ("Päivämäärä ilmoitetaan").
4 Kysy: tehty, 3:00. Jätin kenttiä tyhjäksi, jolloin lomake näytti selkeät keltaiset virhetekstit ("Täytä tämä kenttä"). Kokeilin myös syöttää syntymäajaksi virheellisen luvun ("123123"), mutta lomake hyväksyi sen ja lähetys onnistui.
5 Puhelimella: ei tehty, 3:00. Sivun visuaalinen asettelu näytti kapealla ruudulla (375 px) hyvältä, mutta päävalikko ei auennut lainkaan, eikä osoitetta tai aukioloaikoja löytynyt.

## Löydökset (vakavin ensin)
### 1. Mobiilivalikko ei aukea kapealla näytöllä (vakavuus 4, heuristiikka 3)
Tehtävässä 5 testasin sivustoa puhelinleveydellä (375 px). Vaikka sivun asettelu skaalautui hyvin, päävalikko ei auennut klikattaessa, joten sivuilla liikkuminen estyi kokonaan.
Ehdotus: Korjaa mobiilivalikon avauspainikkeen toiminta.

### 2. Kurssilistauksesta puuttuvat alkamispäivät ja kurssien erot jäävät epäselviksi (vakavuus 3, heuristiikka 2)
Tehtävässä 3 avasin henkilöautokurssien listan. Sivulla on seitsemän kertaa identtinen otsikko "Car (B)" eri hinnoilla (2000–2200 €) ilman selitystä hintaeroille, ja alkamispäivänä lukee vain "Päivämäärä ilmoitetaan". Lisäksi otsikko on englanniksi muuten suomenkielisellä sivulla.
Ehdotus: Käännä kurssin nimi suomeksi ("Henkilöauto (B)"), merkitse alkamispäivät kalenteriin ja kerro, mitä eri hintaisiin paketteihin sisältyy.

### 3. Osoite ja aukioloajat puuttuvat, ja etusivulla on väärä paikkakunta (vakavuus 3, heuristiikka 4)
Tehtävässä 2 etsin autokoulun osoitetta ja aukioloaikoja kahden minuutin ajan, mutta niitä ei löytynyt. Lisäksi yläpalkissa lukee "Autokoulu | Alajärvi", mutta etusivun otsikossa lukee "AUTOKOULU NAANTALIN AURINGOSSA".
Ehdotus: Lisää toimipisteen katuosoite ja aukioloajat Yhteystiedot-sivulle sekä alatunnisteeseen ja korjaa etusivun paikkakuntatieto yhtenäiseksi.

### 4. Syntymäaikakenttä hyväksyy virheellisen muodon ilman huomautusta (vakavuus 2, heuristiikka 5)
Tehtävässä 4 syötin syntymäaika-kenttään luvun "123123", vaikka kentän vihjeessä pyydetään muotoa "pp.kk.vvvv". Lomake ei huomauttanut virheestä, vaan hyväksyi tiedon ja antoi lähettää lomakkeen.
Ehdotus: Lisää syntymäaika-kenttään muototarkistus tai päivämäärävalitsin, joka estää virheelliset syötteet.

### 5. Etusivun "Tutustu Ajokaistaan" -linkki erottuu huonosti taustasta (vakavuus 2, heuristiikka 8)
Etusivun yläosassa "Tutustu kursseihin" -painikkeen vieressä oleva tummansininen tekstilinkki sulautuu tummaan taustaan ja on lähes lukukelvoton.
Ehdotus: Vaihda linkin väri vaaleaksi (esim. valkoiseksi tai keltaiseksi), jotta kontrasti taustaan on riittävä.

## Mikä toimi
- Yhteystietosivu löytyi etusivulta heti (5 sekunnissa).
- Lomakkeen tyhjien kenttien ja sähköpostiosoitteen virheilmoitukset olivat selkeitä keltaisia tekstejä heti kentän alla ("Täytä tämä kenttä", "Sähköpostiosoitteeseen kuuluu @-osa").
- Lomakkeen lähetyksen jälkeen sivu antoi selkeän vahvistusviestin ("Lomake on täytetty oikein").
- Kapean näytön asettelu näytti visuaalisesti siistiltä.
