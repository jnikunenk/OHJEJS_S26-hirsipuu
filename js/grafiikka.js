// Samulin grafiikka-js


// Hirsipuun muuttuja

const hirsipuu = document.getElementById("hirsipuu");


// Ajastimen muuttujat

let sekunnit = 0;
let ajastin = null;
const aika = document.getElementById("aika");



// Koordinaatisto 200 x 200

hirsipuu.setAttribute("viewBox", "0 0 200 200");
hirsipuu.setAttribute("stroke", "currentColor");
hirsipuu.setAttribute("fill", "none");



export function piirraHirsipuu(virheet) {

    // ITSE HIRSIPUUU


    // maa
    hirsipuu.innerHTML = '<line x1="15" y1="185" x2="110" y2="185" stroke-width="6" />';
    // pystytolppa
    hirsipuu.innerHTML += '<line x1="45" y1="185" x2="45" y2="20" stroke-width="6" />';
    // yläpalkki
    hirsipuu.innerHTML += '<line x1="45" y1="20" x2="135" y2="20" stroke-width="6" />';
    // tukipuu tolpan ja palkin välissä
    hirsipuu.innerHTML += '<line x1="45" y1="55" x2="80" y2="20" stroke-width="4" />';
    // köysi (ohut viiva = narua)
    hirsipuu.innerHTML += '<line x1="130" y1="20" x2="130" y2="48" stroke-width="2" />';


    // UKKO

    if (virheet >= 1) {
        // pää
        hirsipuu.innerHTML += '<circle cx="130" cy="62" r="14" stroke-width="4" />';
    }

    if (virheet >= 2) {
        // torso
        hirsipuu.innerHTML += '<line x1="130" y1="76" x2="130" y2="124" stroke-width="4" />';
    }

    if (virheet >= 3) {
        // vasen käsi
        hirsipuu.innerHTML += '<line x1="130" y1="86" x2="110" y2="110" stroke-width="4" />';
    }

    if (virheet >= 4) {
        // oikea käsi
        hirsipuu.innerHTML += '<line x1="130" y1="86" x2="150" y2="110" stroke-width="4" />';
    }

    if (virheet >= 5) {
        // vasen jalka
        hirsipuu.innerHTML += '<line x1="130" y1="124" x2="114" y2="158" stroke-width="4" />';
    }

    if (virheet >= 6) {
        // oikea jalka
        hirsipuu.innerHTML += '<line x1="130" y1="124" x2="146" y2="158" stroke-width="4" />';
        // peli hävitty: X-silmät
        hirsipuu.innerHTML += '<path d="M122 56 L128 62 M128 56 L122 62 M132 56 L138 62 M138 56 L132 62" stroke-width="2" />';
    }
}


// AJASTIMEN KÄYNNISTYS

export function kaynnistaAjastin () {

   clearInterval(ajastin);   // pysäytetään vanha ajastin, jos sellainen on käynnissä
   sekunnit = 0;
   aika.textContent = "00:00";


   
   ajastin = setInterval(() => {

    sekunnit += 1;

    // muutetaan sekunnit muotoon MM:SS

    const min = Math.floor(sekunnit / 60);
    const sek = sekunnit % 60;

    aika.textContent = String(min).padStart(2, "0") + ":" + String(sek).padStart(2, "0");

   }, 1000);

}


// AJASTIMEN PYSÄYTYS

export function pysaytaAjastin() {

   clearInterval(ajastin);   
   ajastin = null;           

   return sekunnit;       
}



