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

   const tulokset = JSON.parse(teksti);

   // tyhjä nimimerkki korvataan nimellä "Nimetön", jotta myös tuonti hyväksyy tuloksen
   for (const tulos of tulokset) {
      tulos.nimimerkki = (tulos.nimimerkki || "").trim() || "Nimetön";
   }

   return tulokset;
}


// TALLENNA TULOS
// Lisää yhden pelin tuloksen listaan ja tallentaa koko listan

export function tallennaTulos(tulos) {

   tulos.nimimerkki = tulos.nimimerkki.trim();

   // ilman nimimerkkiä tulosta ei tallenneta
   if (tulos.nimimerkki === "") {
      return;
   }

   tulos.tallennettu = Date.now();   // aikaleima, josta tuplat tunnistetaan tuonnissa

   const tulokset = haeTulokset();
   tulokset.push(tulos);

   tallennaKaikki(tulokset);
}


// TALLENNA KAIKKI
// Tallentaa koko tuloslistan kerralla (Olenan tuonti käyttää tätä)

export function tallennaKaikki(tulokset) {

   localStorage.setItem(AVAIN, JSON.stringify(tulokset));

   // jos tulosnäkymä on auki, päivitetään se heti (uusi peli tai tuonti)
   if (!document.getElementById("tulosnakyma").hidden) {
      naytaTulokset();
   }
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


// PARHAAT PELIT
// Palauttaa kymmenen parasta voitettua peliä: vähiten virheitä ensin, samoilla virheillä nopeampi ensin

export function parhaatPelit() {

   const voitot = haeTulokset().filter(tulos => tulos.voitto);

   voitot.sort((a, b) => a.virheet - b.virheet || a.aika - b.aika);

   return voitot.slice(0, 10);
}


// RYHMITTELE PELAAJAT
// Kokoaa pelit nimimerkeittäin ja järjestää pelaajat paremmuusjärjestykseen
// Palauttaa taulukon: [{ nimimerkki, voitot, haviot, pelit }, ...]

export function ryhmittelePelaajat() {

   const pelaajat = [];

   for (const tulos of haeTulokset()) {

      // etsitään pelaaja listasta, tai lisätään uusi jos häntä ei vielä ole

      let pelaaja = pelaajat.find(p => p.nimimerkki === tulos.nimimerkki);

      if (!pelaaja) {
         pelaaja = { nimimerkki: tulos.nimimerkki, voitot: 0, haviot: 0, pelit: [] };
         pelaajat.push(pelaaja);
      }

      if (tulos.voitto) {
         pelaaja.voitot++;
      } else {
         pelaaja.haviot++;
      }

      pelaaja.pelit.push(tulos);
   }

   // paras erotus (voitot - häviöt) ensin, tasatilanteessa enemmän voittoja ensin

   pelaajat.sort((a, b) => (b.voitot - b.haviot) - (a.voitot - a.haviot) || b.voitot - a.voitot);

   return pelaajat;
}


// MUOTOILE AIKA
// Muuttaa sekunnit muotoon MM:SS

function muotoileAika(sekunnit) {

   const min = Math.floor(sekunnit / 60);
   const sek = sekunnit % 60;

   return String(min).padStart(2, "0") + ":" + String(sek).padStart(2, "0");
}


// PELAAJAN TEKSTI
// Pelaajan rivi, esim. "Samuli – voitot: 3, häviöt: 1, erotus: 2"

function pelaajanTeksti(pelaaja) {

   const erotus = pelaaja.voitot - pelaaja.haviot;

   return pelaaja.nimimerkki + " – voitot: " + pelaaja.voitot + ", häviöt: " + pelaaja.haviot + ", erotus: " + erotus;
}


// NÄYTÄ TULOKSET
// Näyttää koonnin, top 10 -taulukon ja jokaisen pelaajan pelit tulosnäkymässä

export function naytaTulokset() {

   const koonti = laskeKoonti();
   const pelaajat = ryhmittelePelaajat();

   // 1. Kaikkien pelien koonti

   document.getElementById("koonti").textContent = "Kaikki pelit – voitot: " + koonti.voitot + ", häviöt: " + koonti.haviot;

   // 2. Top 10: yksi taulukon rivi jokaisesta pelistä

   const top10 = document.getElementById("top10");
   top10.innerHTML = "";

   const parhaat = parhaatPelit();
   let sija = 1;

   for (let i = 0; i < parhaat.length; i++) {

      const peli = parhaat[i];
      const edellinen = parhaat[i - 1];

      // jaettu sija: jos virheet ja aika ovat samat kuin edellisellä, sija ei muutu
      if (edellinen && (peli.virheet !== edellinen.virheet || peli.aika !== edellinen.aika)) {
         sija = i + 1;
      }

      const rivi = document.createElement("tr");

      for (const teksti of [sija, peli.nimimerkki, peli.virheet, muotoileAika(peli.aika)]) {
         const solu = document.createElement("td");
         solu.textContent = teksti;
         rivi.append(solu);
      }

      top10.append(rivi);
   }

   // 3. Pelaajat: jokaisesta avattava <details>, jonka sisällä on lista peleistä

   const pelaajalista = document.getElementById("pelaajat");
   pelaajalista.innerHTML = "";

   for (const pelaaja of pelaajat) {

      const otsikko = document.createElement("summary");
      otsikko.textContent = pelaajanTeksti(pelaaja);

      const pelilista = document.createElement("ul");

      for (const peli of pelaaja.pelit) {
         const rivi = document.createElement("li");
         rivi.textContent = peli.sana.toUpperCase() + " – " + (peli.voitto ? "voitto" : "häviö") + ", aika " + muotoileAika(peli.aika) + ", virheitä " + peli.virheet;
         pelilista.append(rivi);
      }

      const laatikko = document.createElement("details");
      laatikko.append(otsikko, pelilista);
      pelaajalista.append(laatikko);
   }

   // 4. Tulosnäkymä näkyviin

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

// Uusi peli -nappi piilottaa tulosnäkymän

document.getElementById("uusi-peli").addEventListener("click", () => {
   document.getElementById("tulosnakyma").hidden = true;
});