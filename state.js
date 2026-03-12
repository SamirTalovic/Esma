const imeInput = document.querySelector('#ime');
const emailInput = document.querySelector('#email');
const button = document.querySelector('.btn');
const userList = document.querySelector('.user-list');
const searchInput = document.querySelector('#search');

let users = JSON.parse(localStorage.getItem('users')) || [];

// INICIJALNI PRIKAZ
prikaziKorisnike(users);

// DODAVANJE
button.addEventListener('click', () => {
    const ime = imeInput.value;
    const email = emailInput.value;

    if (ime === '' || email === '') {
        alert('Sva polja su obavezna');
        return;
    }

    users.push({ ime, email });
    sacuvaj();
    prikaziKorisnike(users);

    imeInput.value = '';
    emailInput.value = '';
});

// PRIKAZ
function prikaziKorisnike(lista) {
    userList.innerHTML = '';

    lista.forEach((user, index) => {
        const li = document.createElement('li');

        li.innerHTML = `
            <span>${user.ime} - ${user.email}</span>
            <button class="delete">X</button>
        `;

        li.querySelector('.delete').addEventListener('click', () => {
            users.splice(index, 1);
            sacuvaj();
            prikaziKorisnike(users);
        });

        userList.appendChild(li);
    });
}

// PRETRAGA (FILTER)
searchInput.addEventListener('input', () => {
    const value = searchInput.value.toLowerCase();

    const filtrirani = users.filter(user =>
        user.ime.toLowerCase().includes(value) ||
        user.email.toLowerCase().includes(value)
    );

    prikaziKorisnike(filtrirani);
});

// LOCAL STORAGE
function sacuvaj() {
    localStorage.setItem('users', JSON.stringify(users));
}
fetch("www.samirovabaza.com/create")