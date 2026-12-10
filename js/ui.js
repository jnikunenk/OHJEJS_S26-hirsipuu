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
    const merkki = tapahtuma.key.toLowerCase();
    if (aakkoset.includes(merkki)) {
      kasittelija(merkki);
    }
  });
}