// Samulin tulokset-js

// Olena
import { avaaTiedostonvalitsin } from './tuonti.js';

// Avain, jolla tulokset tallennetaan localStorageen

const AVAIN = "tulokset";


// HAE TULOKSET
// Palauttaa tallennetut tulokset taulukkona, tai tyhjän taulukon jos mitään ei ole tallennettu

export function haeTulokset() {

   const teksti = localStorage.getItem(AVAIN);

   if (teksti === null) {
      return [];
   }

   return JSON.parse(teksti);
}


// TALLENNA TULOS
// Lisää yhden pelin tuloksen listaan ja tallentaa koko listan

export function tallennaTulos(tulos) {

   tulos.tallennettu = Date.now();   // aikaleima, josta tuplat tunnistetaan tuonnissa

   const tulokset = haeTulokset();
   tulokset.push(tulos);

   tallennaKaikki(tulokset);
}


// TALLENNA KAIKKI
// Tallentaa koko tuloslistan kerralla (Olenan tuonti käyttää tätä)

export function tallennaKaikki(tulokset) {

   localStorage.setItem(AVAIN, JSON.stringify(tulokset));
}


// KOONTI
// Laskee tuloksista voittojen ja häviöiden määrän

export function laskeKoonti() {

   const tulokset = haeTulokset();

   let voitot = 0;
   let haviot = 0;

   for (const tulos of tulokset) {
      if (tulos.voitto) {
         voitot++;
      } else {
         haviot++;
      }
   }

   return { voitot: voitot, haviot: haviot };
}


// NÄYTÄ TULOKSET
// Näyttää koonnin ja listan peleistä tulosnäkymässä

export function naytaTulokset() {


    const koonti = laskeKoonti();

    document.getElementById("koonti").textContent = "Voitot: " + koonti.voitot + ", Häviöt: " + koonti.haviot;

    // Lista: yksi <li> jokaisesta pelistä

    const lista = document.getElementById("tuloslista");
    lista.innerHTML = "";  

    for (const tulos of haeTulokset()) {

        // sekunnit muotoon MM:SS

        const min = Math.floor(tulos.aika / 60);
        const sek = tulos.aika % 60;
        const aika = String(min).padStart(2, "0") + ":" + String(sek).padStart(2, "0");

        const rivi = document.createElement("li");
        rivi.textContent = tulos.sana.toUpperCase() + " " + aika + " - " + (tulos.voitto ? "voitto" : "häviö") + " (" + tulos.nimimerkki + ")";
        lista.append(rivi);
    }

    // 3. Tulosnäkymä näkyviin

    document.getElementById("tulosnakyma").hidden = false;
}


// VIE JSON
// Lataa tulokset tiedostona tulokset.json

export function vieJson() {

   // 1. tulokset JSON-tekstiksi (null, 2 = siisti muotoilu, kenttä per rivi)

   const teksti = JSON.stringify(haeTulokset(), null, 2);

   // 2. tekstistä tiedosto selaimen muistiin

   const tiedosto = new Blob([teksti], { type: "application/json" });

   // 3. näkymätön linkki, joka lataa tiedoston

   const linkki = document.createElement("a");
   linkki.href = URL.createObjectURL(tiedosto);
   linkki.download = "tulokset.json";
   linkki.click();

}


// Tulokset-nappi näyttää tulosnäkymän

document.getElementById("nayta-tulokset").addEventListener("click", naytaTulokset);

// Vie JSON -nappi lataa tulokset tiedostona

document.getElementById("vie-json").addEventListener("click", vieJson);

// Olena : Tuo JSON -nappi käynnistää tiedoston valinnan
document.getElementById("tuo-json").addEventListener("click", avaaTiedostonvalitsin);