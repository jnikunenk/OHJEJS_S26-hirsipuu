import {
    arvaa,
    naytettavaSana,
    nollaaPelinTila,
    onVoitto,
    onHavio,
    valitseSana,
    virheet,
    haeVirheidenEnimmaismaara,
} from './peli.js';

import {
    luoNappaimisto,
    kuunteleNappaimistoa,
    merkitseKaytetty,
    paivitaSana,
    paivitaVirheet,
    paivitaVaarat,
    naytaLopputulos,
    piilotaLopputulos,
} from './ui.js';

import {
    piirraHirsipuu,
    kaynnistaAjastin,
    pysaytaAjastin,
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

function paivitaUi() {
    paivitaSana(naytettavaSana(sana));
    paivitaVirheet(virheet(), haeVirheidenEnimmaismaara());
    //paivitaVaarat(); // TODO: muista väärät arvaukset
    piirraHirsipuu(virheet());
}

function aloitaPeli() {
    nollaaPelinTila();

    sana = valitseSana(sanasto);
    kaynnistaAjastin();
    
    luoNappaimisto(kasitteleArvaus);
    piilotaLopputulos();
    paivitaUi();
}

// Samulin lisäämä tallennaTulos-kutsu olemassa olevaan lopetaPeli-funktioon

import { tallennaTulos } from './tulokset.js';

function lopetaPeli() {
    const aika = pysaytaAjastin();
    tallennaTulos({
        nimimerkki: document.getElementById("nimimerkki").value,
        sana: sana,
        voitto: onVoitto(sana),
        virheet: virheet(),
        aika: aika,
    });
}

function kasitteleArvaus(kirjain) {
    if (!arvaa(kirjain, sana)) {
        return; // Arvausta ei hyväksytty
    }

    merkitseKaytetty(kirjain);
    paivitaUi();

    if (onVoitto(sana)) {
        lopetaPeli();
        naytaLopputulos(true, sana);
    } else if (onHavio()) {
        lopetaPeli();
        naytaLopputulos(false, sana);
    }
}

lataaSanasto();
kuunteleNappaimistoa(kasitteleArvaus);
piirraHirsipuu(0); // aloitusnäkymässä tyhjä hirsipuu

document.getElementById("uusi-peli").addEventListener("click", aloitaPeli);