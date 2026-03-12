const imeInput = document.querySelector('#ime');
const emailInput = document.querySelector('#email');
const button = document.querySelector('.btn');
const userList = document.querySelector('.user-list');

let users = [];
let editIndex = null;

// SAVE / UPDATE
button.addEventListener('click', () => {

    const ime = imeInput.value;
    const email = emailInput.value;

    if (ime === '' || email === '') {
        alert('Sva polja su obavezna');
        return;
    }

    if (editIndex === null) {
        // CREATE
        users.push({ ime, email });
    } else {
        // UPDATE
        users[editIndex].ime = ime;
        users[editIndex].email = email;
        editIndex = null;
        button.textContent = "Sačuvaj";
    }

    imeInput.value = '';
    emailInput.value = '';

    prikaziKorisnike();
});

// READ
function prikaziKorisnike() {
    userList.innerHTML = '';

    users.forEach((user, index) => {
        const li = document.createElement('li');

        li.innerHTML = `
            <span>${user.ime} - ${user.email}</span>
            <div class="actions">
                <button class="edit">Izmeni</button>
                <button class="delete">Obriši</button>
            </div>
        `;

        // DELETE
        li.querySelector('.delete').addEventListener('click', () => {
            users.splice(index, 1);
            prikaziKorisnike();
        });
        
        // EDIT
        li.querySelector('.edit').addEventListener('click', () => {
            imeInput.value = user.ime;
            emailInput.value = user.email;
            editIndex = index;
            button.textContent = "Izmeni";
        });

        userList.appendChild(li);
    });
}
