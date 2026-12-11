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

   const tulokset = haeTulokset();   
   tulokset.push(tulos);            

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
