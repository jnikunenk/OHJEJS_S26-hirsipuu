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