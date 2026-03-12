const imeInput = document.querySelector('#ime');
const emailInput = document.querySelector('#email');
const sifraInput = document.querySelector('#sifra');
const button = document.querySelector('.form-btn');
const message = document.querySelector('.message');

button.addEventListener('click', () => {

    const ime = imeInput.value;
    const email = emailInput.value;
    const sifra = sifraInput.value;

    // VALIDACIJA
    if (ime === '' || email === '' || sifra === '') {
        message.textContent = "Sva polja su obavezna!";
        message.style.color = "red";
        return;
    }

    if (ime.length < 3) {
        message.textContent = "Ime mora imati bar 3 slova!";
        message.style.color = "red";
        return;
    }

    if (!email.includes('@')) {
        message.textContent = "Email nije ispravan!";
        message.style.color = "red";
        return;
    }

    if (sifra.length < 6) {
        message.textContent = "Lozinka mora imati bar 6 karaktera!";
        message.style.color = "red";
        return;
    }

    // USPEH
    message.textContent = `Hvala na prijavi, ${ime}!`;
    message.style.color = "green";

});
