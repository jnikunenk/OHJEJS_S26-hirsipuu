// Samulin tulokset-js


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

// Tulokset-nappi näyttää tulosnäkymän

document.getElementById("nayta-tulokset").addEventListener("click", naytaTulokset);
