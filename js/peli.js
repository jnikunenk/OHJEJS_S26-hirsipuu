// Pelin tila
let maxVirheet = 6;
let kaytetytSanat = [];
let arvaukset = [];
let virheidenMaara = 0;

// Palauttaa maxVirheet-arvon
function haeVirheidenEnimmaismaara() {
    return maxVirheet;
}

// Asettaa maxVirheet-arvon
function asetaVirheidenEnimmaismaara(maara) {
    if (!Number.isInteger(maara) || maara < 1) {
        throw new Error("Virheiden enimmäismäärän pitää olla positiivinen kokonaisluku.");
    }
    
    maxVirheet = maara;
}

// Nollaa pelin tilan
function nollaaPelinTila() {
    arvaukset = [];
    virheidenMaara = 0;
}

// Valitsee sanan satunnaisesti sanastosta
function valitseSana(sanasto) {
    if (!sanasto || !Array.isArray(sanasto) || sanasto.length === 0) {
        throw new Error("Yhtään pelisanaa ei löytynyt.");        
    }

    if (sanasto.length === 1) {
        const sana = sanasto[0];
        sana.match(/[^a-zöäå]/gi)?.forEach(merkki => arvaukset.push(merkki.toLowerCase()));
        return sana;
    }

    let sana;

    do {
        sana = sanasto[Math.floor(Math.random() * sanasto.length)];
    }
    while (kaytetytSanat.includes(sana))
    
    kaytetytSanat.push(sana);

    if (kaytetytSanat.length === sanasto.length) {
        // Poistetaan suunnilleen ensimmäinen puolikas sanoista, joita on käytetty jo kauan sitten
        const puoletSanastosta = Math.floor(kaytetytSanat.length / 2);
        kaytetytSanat.splice(0, puoletSanastosta);
    }

    sana.match(/[^a-zöäå]/gi)?.forEach(merkki => arvaukset.push(merkki.toLowerCase()));

    return sana;
}

// Tarkistaa, onko kirjain arvattu oikein
function arvaa(kirjain, sana) {
    if (typeof kirjain !== "string" || kirjain.length !== 1) {
        return false;
    }
    
    kirjain = kirjain.toLowerCase();

    if (kirjain.length !== 1) {
        return false;
    }

    // Ei hyväksytä samaa arvausta uudelleen
    if (arvaukset.includes(kirjain.toLowerCase())) {
        return false;
    }

    // Peli on jo päättynyt
    if (onVoitto(sana) || onHavio()) {
        return false;
    }

    arvaukset.push(kirjain.toLowerCase());

    // Tarkistetaan, löytyykö kirjain sanasta
    if (!sana.toLowerCase().includes(kirjain)) {
        virheidenMaara++;
    }

    return true;
}

// Palauttaa näytettävän sanan
function naytettavaSana(sana) {
    return sana.split("")
        .map(kirjain => arvaukset.includes(kirjain.toLowerCase()) ? kirjain : "_")
        .join(" ");
}

// Palauttaa väärien arvausten määrän
function virheet() {
    return virheidenMaara;
}

// Tarkistaa, onko peli voitettu
function onVoitto(sana) {
    return sana.split("").every(kirjain => arvaukset.includes(kirjain.toLowerCase()));
}

// Tarkistaa, onko peli hävitty
function onHavio() {
    return virheidenMaara >= maxVirheet;
}

export {
    arvaa,
    asetaVirheidenEnimmaismaara,
    haeVirheidenEnimmaismaara,
    naytettavaSana,
    nollaaPelinTila,
    onHavio,
    onVoitto,
    valitseSana,
    virheet,
};