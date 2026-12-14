# Vertaiskäytettävyystesti: kq7vvqgux5
Testattu: 14.12.2026, PC, Chrome

## 1. Ensivilkaisu
Autokorjaamo, joka tarjoaa auton huoltoa Kauhavalla.

## Tehtävät
2 Käytännöt: ei tehty, noin 5:00. Huoltoon pääsee varaamalla ajan sivuston huoltopyynnöllä. Osoitetta ei löytynyt mistään. Aukioloajoista löytyi alatunnisteesta vain yleinen maininta "Avoinna arkisin. Lauantaisin sopimuksen mukaan", ei kellonaikoja. Etusivun "Yhteystiedot ja aukioloajat" -kohta jäi tilaan "Ladataan asiakastietoja...".
3 Valitse: tehty, 0:15. Valitsin renkaanvaihdon, ja palvelu sekä sen hinta löytyivät Palvelut-sivulta.
4 Kysy: tehty, 2:00. Jätin kenttiä tyhjäksi ja syötin rekisterinumeroksi "moi". Lomake esti lähetyksen ja merkkasi virheelliset kentät keltaisella. Kun täytin tiedot oikein, lomake meni läpi.
5 Puhelimella: ei tehty, 3:00. Sivuston asettelu ja valikko toimivat kapealla ruudulla hyvin, mutta osoite ja kellonajat puuttuivat edelleen samasta syystä kuin tehtävässä 2.

## Löydökset (vakavin ensin)
### 1. Osoite ja aukioloajat puuttuvat (vakavuus 4, heuristiikka 1)
Tehtävässä 2 yritin selvittää, missä ja milloin korjaamolle pääsee. Etusivun kohdassa "Yhteystiedot ja aukioloajat" luki "Ladataan asiakastietoja...", eikä teksti vaihtunut miksikään. Osoitetta ei löytynyt mistään sivulta (ei myöskään Palvelut-sivulta), ja alatunnisteessa oli vain karkea maininta "Avoinna arkisin".
Ehdotus: Näytä osoite ja kellonajat kiinteänä tekstinä alatunnisteessa ja näytä virheilmoitus, jos tietojen lataus epäonnistuu.

### 2. Lomakkeen virheet merkitään vain värillä ilman tekstiä (vakavuus 3, heuristiikka 9)
Tehtävässä 4 jätin kenttiä tyhjäksi ja syötin virheellisen rekisterinumeron ("moi"). Lomake esti lähetyksen ja korosti kentän keltaisella, mutta ei kertonut tekstinä, mikä on vialla tai missä muodossa rekisterinumero pitää syöttää.
Ehdotus: Lisää kenttien alle selkeä virheteksti (esim. "Pakollinen kenttä" ja "Syötä rekisterinumero muodossa ABC-123").

### 3. Päävalikon linkit näyttävät toimintopainikkeilta eikä aktiivinen sivu erotu (vakavuus 2, heuristiikka 4)
Etusivun ylävalikon linkit (Etusivu, Meistä, Palvelut, Huoltopyyntö) on tyylitelty samanlaisiksi sinisiksi napeiksi kuin sivun alaosan toimintopainike ("Siirry huoltopyyntöön"). Lisäksi valikosta ei näe, millä sivulla käyttäjä parhaillaan on.
Ehdotus: Muotoile navigaatiolinkit selkeiksi tekstilinkeiksi ja korosta aktiivinen sivu (esim. alleviivauksella tai tummemmalla taustalla).

## Mikä toimi
- Etusivun rakenne on selkeä: palvelulista ja huoltopyyntönappi löytyvät helposti.
- Palvelut-sivulla on selkeät hinnat palveluille (esim. renkaanvaihto).
- Lomake tarkistaa syötteet eikä päästä tyhjiä kenttiä tai virheellistä rekisterinumeroa läpi.
- Sivusto skaalautuu ja toimii asettelun puolesta hyvin myös kapealla puhelinnäytöllä.
