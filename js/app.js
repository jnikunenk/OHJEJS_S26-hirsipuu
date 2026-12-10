import {
    nollaaPelinTila,
    valitseSana,
} from './peli.js';

import {
    kaynnistaAjastin,
    pysaytaAjastin,
    // Samulin lisäämä funktio:
    piirraHirsipuu,
} from './grafiikka.js';

let sanasto;
let sana;

async function lataaSanasto() {
    const url = "sanasto.json";

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        sanasto = await response.json();
    } catch (error) {
        console.error(error.message);
    }
}

function aloitaPeli() {
    nollaaPelinTila();
    sana = valitseSana(sanasto);
    kaynnistaAjastin();
    piirraHirsipuu(0);
}

function lopetaPeli() {
    pysaytaAjastin();
}

function kasitteleArvaus(kirjain) {

}

lataaSanasto();

document.getElementById("uusi-peli").addEventListener("click", aloitaPeli);