import { haeTulokset, tallennaKaikki } from "./tulokset.js";

// Tarkistaa, että yksi tulos sisältää kaikki tarvittavat tiedot oikeassa muodossa
function onkoTulosKelvollinen(tulos) {
    return (
        tulos !== null &&
        typeof tulos === "object" &&
        typeof tulos.nimimerkki === "string" &&
        tulos.nimimerkki.trim() !== "" &&
        typeof tulos.sana === "string" &&
        tulos.sana.trim() !== "" &&
        typeof tulos.voitto === "boolean" &&
        Number.isInteger(tulos.virheet) &&
        tulos.virheet >= 0 &&
        Number.isFinite(tulos.aika) &&
        tulos.aika >= 0 &&
        Number.isInteger(tulos.tallennettu) &&
        tulos.tallennettu > 0
    );
}

// Lukee valitun JSON-tiedoston ja tuo tulokset localStorageen
function tuoJson(tiedosto) {
    if (!tiedosto) {
        return;
    }

    const lukija = new FileReader();

    lukija.onload = function () {
        try {
            const tuodutTulokset = JSON.parse(lukija.result);

            // Tarkistetaan, että tiedosto sisältää tuloslistan
            if (!Array.isArray(tuodutTulokset) ||
                !tuodutTulokset.every(onkoTulosKelvollinen)) {
                throw new Error("Tiedosto ei sisällä kelvollista tuloslistaa.");
            }

            const nykyisetTulokset = haeTulokset();

            const aikaleimat = new Set(
                nykyisetTulokset.map(tulos => tulos.tallennettu)
            );

            const uudetTulokset = tuodutTulokset.filter(tulos => {
                if (aikaleimat.has(tulos.tallennettu)) {
                    return false;
                }

                aikaleimat.add(tulos.tallennettu);
                return true;
            });

            const kaikkiTulokset = [...nykyisetTulokset, ...uudetTulokset];

            tallennaKaikki(kaikkiTulokset);

            alert(
                "Tulosten tuonti onnistui. Uusia tuloksia lisättiin: " +
                uudetTulokset.length + "."
            );

        } catch (virhe) {
            alert("Tulosten tuonti epäonnistui: " + virhe.message);
        }
    };

    lukija.onerror = function () {
        alert("Tiedoston lukeminen epäonnistui.");
    };

    lukija.readAsText(tiedosto);
}

// Avataan tiedostonvalitsin Tuo JSON -painikkeesta
export function avaaTiedostonvalitsin() {
    const tiedostonValitsin = document.createElement("input");

    tiedostonValitsin.type = "file";
    tiedostonValitsin.accept = ".json,application/json";

    tiedostonValitsin.addEventListener("change", function () {
        const tiedosto = tiedostonValitsin.files[0];

        if (tiedosto) {
            tuoJson(tiedosto);
        }
    });

    tiedostonValitsin.click();
}
