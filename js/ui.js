// ui.js – käyttöliittymä (Robert)

const aakkoset = 'abcdefghijklmnopqrstuvwxyzåäö';

// Luo kirjainpainikkeet #nappaimisto-elementtiin.
// kasittelija = funktio, jonka app.js antaa. Sitä kutsutaan, kun painiketta painetaan.
export function luoNappaimisto(kasittelija) {
  const painikeAlue = document.querySelector('#nappaimisto');
  painikeAlue.innerHTML = '';

  for (const merkki of aakkoset) {
    const painike = document.createElement('button');
    painike.textContent = merkki.toUpperCase();
    painike.dataset.kirjain = merkki; // tämän avulla merkitseKaytetty löytää painikkeen myöhemmin
    painike.addEventListener('click', () => kasittelija(merkki));
    painikeAlue.append(painike);
  }
}

// US-007: merkitsee arvatun kirjaimen painikkeen käytetyksi.
export function merkitseKaytetty(kirjain) {
  const painike = document.querySelector(`#nappaimisto button[data-kirjain="${kirjain}"]`);
  if (painike) {
    painike.disabled = true;
    painike.classList.add('kaytetty');
  }
}

// US-014: tietokoneen näppäimistöllä arvaaminen.
// kasittelija = sama funktio, jonka app.js antaa luoNappaimisto-funktiolle.
export function kuunteleNappaimistoa(kasittelija) {
  document.addEventListener('keydown', tapahtuma => {
    if (tapahtuma.target.tagName === 'INPUT') return; // kirjoitus tekstikenttään ei ole arvaus
    const merkki = tapahtuma.key.toLowerCase();
    if (aakkoset.includes(merkki)) {
      kasittelija(merkki);
    }
  });
}

// US-003: näyttää arvattavan sanan, esim. "k _ s _ a".
// teksti tulee peli.js:n naytettavaSana-funktiolta app.js:n kautta.
export function paivitaSana(teksti) {
  document.querySelector('#sana').textContent = teksti;
}

// Näyttää virheet muodossa "3/6".
export function paivitaVirheet(maara, maksimi) {
  document.querySelector('#virheet').textContent = `${maara}/${maksimi}`;
}

// Näyttää väärin arvatut kirjaimet, esim. "R, T, E".
export function paivitaVaarat(kirjaimet) {
  document.querySelector('#vaarat').textContent = kirjaimet.join(', ').toUpperCase();
}

// US-008 / US-009: näyttää pelin lopputuloksen ja oikean sanan.
// voitto = true tai false, sana = arvattava sana
export function naytaLopputulos(voitto, sana) {
  document.querySelector('#lopputulos').textContent = voitto ? 'Voitit!' : 'Hävisit';
  document.querySelector('#oikea-sana').textContent = sana.toUpperCase();
  document.querySelector('#loppunakyma').hidden = false;
}

// Piilottaa lopputuloksen, kun aloitetaan uusi peli.
export function piilotaLopputulos() {
  document.querySelector('#loppunakyma').hidden = true;
}