# Testaus

## Sprintti 1 – peruspeli

Testitapaukset tehtävänannon testaussuunnitelmasta (T-001–T-014). Tulos-sarake täytetään, kun testi on ajettu.

| Testi | Testattava tilanne | Odotettu tulos | Tarina | Tulos | Testaaja / pvm |
|---|---|---|---|---|---|
| T-001 | Uusi peli aloitetaan | Sana valitaan ja laskurit nollautuvat. | US-001, US-002 | | |
| T-002 | Arvataan oikea kirjain | Kirjain paljastuu. | US-004, US-005 | | |
| T-003 | Kirjain esiintyy sanassa useasti | Kaikki esiintymät paljastuvat. | US-005 | | |
| T-004 | Arvataan väärä kirjain | Virhelaskuri kasvaa yhdellä. | US-006 | | |
| T-005 | Arvataan sama kirjain uudelleen | Virhelaskuri ei kasva. | US-004, US-007 | OK | Robert 15.12. |
| T-006 | Arvataan ä tai ö | Kirjain käsitellään oikein. | US-004, US-013 | OK | Robert 15.12. |
| T-007 | Arvataan iso kirjain pienen sijaan | Kirjain tunnistetaan oikein. | US-014 | OK | Robert 15.12. |
| T-008 | Arvataan numero | Syöte hylätään. | US-014 | OK | Robert 15.12. |
| T-009 | Sanassa on yhdysmerkki | Yhdysmerkkiä ei tarvitse arvata. | US-008 | | |
| T-010 | Kuudes väärä arvaus peruspelissä | Peli päättyy tappioon. | US-009 | | |
| T-011 | Sanan viimeinen kirjain arvataan | Peli päättyy voittoon. | US-008 | | |
| T-012 | Peli on päättynyt | Uusia arvauksia ei hyväksytä. | US-008, US-009 | | |
| T-013 | Pelaaja voittaa | Ajanotto pysähtyy. | US-031 | | |
| T-014 | Pelaaja häviää | Ajanotto pysähtyy. | US-031 | | |
| T-015 | Peli alkaa | Sana näkyy alaviivoina, ja alaviivoja on yhtä monta kuin sanassa on kirjaimia. | US-003 | OK | Robert 15.12. |

## Tulokset ja hirsipuugrafiikka

Testitapaukset tehtävänannon testaussuunnitelmasta (T-016–T-019, T-021, T-025 ja T-026). T-028 on tehtävänannon T-015, jonka numero oli jo käytössä. T-029–T-031 on lisätty itse.

| Testi | Testattava tilanne | Odotettu tulos | Tarina | Tulos | Testaaja / pvm |
|---|---|---|---|---|---|
| T-016 | Kahdella pelaajalla on sama virhemäärä | Nopeampi sijoittuu korkeammalle. | US-034 | | |
| T-017 | Pelaajilla on sama virhemäärä ja aika | Jaettu sijoitus käsitellään sovitusti. | US-033, US-034 | | |
| T-018 | Nimimerkki on tyhjä | Tulosta ei tallenneta. | US-032 | | |
| T-019 | Tuloksia ei ole vielä tallennettu | Näytetään tyhjä lista. | US-048 | | |
| T-021 | Sivu ladataan uudelleen | Tallennetut tulokset säilyvät. | US-032 | | |
| T-025 | Pelaaja yrittää tallentaa saman pelin kahdesti | Päällekkäinen tallennus estetään. | US-040 | | |
| T-026 | Viedään tulokset JSON-tiedostoon | Tiedosto sisältää tallennetut tulokset. | US-032 | | |
| T-028 | Tulokset sisältävät eri virhemääriä | Vähiten virheitä tehnyt on ensimmäisenä. | US-033 | | |
| T-029 | Tuloksia on yli kymmenen | Tulostaulukossa näytetään kymmenen parasta tulosta. | US-036 | | |
| T-030 | Arvataan väärä kirjain | Hirsipuuhun piirtyy uusi osa, ja kuudennella virheellä hahmo on valmis. | US-012 | | |
| T-031 | Avataan tulosnäkymä ja klikataan nimimerkkiä | Pelaajan aikaisemmat pelit näkyvät listana. | US-048 | | |
