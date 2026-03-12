const button = document.querySelector('.btn');
const userList = document.querySelector('.user-list');

const API_URL = 'https://jsonplaceholder.typicode.com/users';

button.addEventListener('click', () => {
    ucitajKorisnike();
});

async function ucitajKorisnike() {
    try {
        
        userList.innerHTML = '<li>Učitavanje...</li>';
      
        const response = await fetch(API_URL);
        const users = await response.json();
        console.log(response)
        prikaziKorisnike(users.splice(2,5));

    } catch (error) {
        userList.innerHTML = '<li>Greška pri učitavanju podataka</li>'+error;
    }
}

function prikaziKorisnike(users) {
    userList.innerHTML = '';

    users.forEach(user => {
        const li = document.createElement('li');
        const split = user.email.split("_")
        const join = split.join("")
        li.innerHTML = `
            <strong>${user.name.toLowerCase()}</strong><br>
            ${user.email.toUpperCase()}<br>${join} 
            ${user.address.city}
        `;

        userList.appendChild(li);
    });
}
