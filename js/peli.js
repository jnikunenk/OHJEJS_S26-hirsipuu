const MAX_VIRHEET = 6;

// Pelin tila
let arvaukset = [];
let virheidenMaara = 0;

// Valitsee sanan satunnaisesti sanastosta
function valitseSana(sanasto) {
    if (!sanasto || !Array.isArray(sanasto) || sanasto.length === 0) {
        throw new Error("Yhtään pelisanaa ei löytynyt.");        
    }

    const indeksi = Math.floor(Math.random() * sanasto.length);
    const sana = sanasto[indeksi];

    // Poistetaan käytetty sana sanastosta
    sanasto.splice(indeksi, 1);

    return sana;
}

// Tarkistaa, onko kirjain arvattu oikein
function arvaa(kirjain, sana) {
    kirjain = kirjain.toLowerCase();

    if (kirjain.length > 1) {
        return false;
    }

    // Ei hyväksytä samaa arvausta uudelleen
    if (arvaukset.includes(kirjain)) {
        return false;
    }

    // Peli on jo päättynyt
    if (onVoitto(sana) || onHavio()) {
        return false;
    }

    arvaukset.push(kirjain);

    // Tarkistetaan, löytyykö kirjain sanasta
    if (!sana.includes(kirjain)) {
        virheidenMaara++;
    }

    return true;
}

// Palauttaa näytettävän sanan
function naytettavaSana(sana) {
    return sana.split("")
        .map(kirjain => arvaukset.includes(kirjain) ? kirjain : "_")
        .join(" ");
}

// Palauttaa väärien arvausten määrän
function virheet() {
    return virheidenMaara;
}

// Tarkistaa, onko peli voitettu
function onVoitto(sana) {
    return sana.split("").every(kirjain => arvaukset.includes(kirjain));
}

// Tarkistaa, onko peli hävitty
function onHavio() {
    return virheidenMaara >= MAX_VIRHEET;
}

export { arvaa, naytettavaSana, onHavio, onVoitto, valitseSana, virheet };