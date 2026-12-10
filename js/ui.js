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