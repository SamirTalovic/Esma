const button = document.querySelector('.btn');
const heroSection = document.querySelector('.hero');
const cardsContainer = document.querySelector('.cards');

let prijavljen = false;

button.addEventListener('click', () => {

    if (!prijavljen) {
        console.log ("Javascript radi")
        alert("Javascript radi")
        // PRVI KLIK → napravi div
        const card = document.createElement('div');
        card.classList.add('card');

        card.innerHTML = `
            <h3>Novi kurs</h3>
            <p>Dodat JavaScriptom</p>
        `;

        cardsContainer.appendChild(card);

        // promena dugmeta i hero sekcije
        button.textContent = "Uspešno ste kreirali div ✔";
        button.style.backgroundColor = "#2ecc71";
        button.style.color = "white";

        heroSection.style.background =
            "linear-gradient(135deg, #2ecc71, #27ae60)";

        prijavljen = true;

    } else {
        // DRUGI KLIK → vrati stanje
        button.textContent = "Prijavi se";
        button.style.backgroundColor = "white";
        button.style.color = "#3498db";

        heroSection.style.background =
            "linear-gradient(135deg, #3498db, #6dd5fa)";

        prijavljen = false;
    }
    // SPLIT, SPLICE, SUBSTRING, INCLUDE, LOWER, UPPER
});
// Pocetni string
const ime = "Samir, Jusuf, Bakir";

// Pretvaranje stringa u niz
let imena = ime.split(", ");
// Ispis funkcija (kolona)
function ispisi(text) {
  console.log(text);

  const p = document.createElement("p");
  p.textContent = text;
  document.body.appendChild(p);
}
const substringimena = ime.substring(5,9)
ispisi(substringimena)
// PUSH – dodavanje imena
imena.push("Adnan");
ispisi("Nakon push(): " + imena.join(", "));

// POP – uklanjanje poslednjeg imena
imena.pop();
ispisi("Nakon pop(): " + imena.join(", "));

// SLICE – izdvajanje dela niza
const sliceImena = imena.slice(0, 2);
ispisi("Slice (0,2): " + sliceImena.join(", "));

// SPLICE – zamena imena
imena.splice(1, 1);
ispisi("Nakon splice(): " + imena.join(", "));

// LOWERCASE
ispisi("---- mala slova ----");
imena.forEach(function (ime) {
  ispisi(ime.toLowerCase());
});

// UPPERCASE
ispisi("---- VELIKA slova ----");
imena.forEach(function (ime) {
  ispisi(ime.toUpperCase());
});
 
