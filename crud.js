const titleInput = document.querySelector('#title');
const bodyInput = document.querySelector('#body');
const button = document.querySelector('.btn');
const postList = document.querySelector('.post-list');

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

let posts = [];
let editId = null;

// ===============================
// READ – GET
// ===============================
async function ucitajPostove() {
    const response = await fetch(API_URL + '?_limit=5');
    posts = await response.json();
    prikaziPostove();
}

ucitajPostove();
  
// ===============================
// CREATE / UPDATE – POST / PUT
// ===============================
button.addEventListener('click', async () => {
    const title = titleInput.value;
    const body = bodyInput.value;

    if (title === '' || body === '') {
        alert('Sva polja su obavezna');
        return;
    }

    if (editId === null) {
        // CREATE
        const response = await fetch(API_URL, {
            method: 'POST',
            body: JSON.stringify({
                title,
                body,
                userId: 1
            }),
            headers: {
                'Content-type': 'application/json'
            }
        });

        const newPost = await response.json();
        posts.unshift(newPost);

    } else {
        // UPDATE
        await fetch(API_URL + '/' + editId, {
            method: 'PUT',
            body: JSON.stringify({
                title,
                body,
                userId: 1
            }),
            headers: {
                'Content-type': 'application/json'
            }
        });

        posts = posts.map(post =>
            post.id === editId ? { ...post, title, body } : post
        );

        editId = null;
        button.textContent = "Sačuvaj";
    }

    titleInput.value = '';
    bodyInput.value = '';

    prikaziPostove();
});
 
// ===============================
// DELETE
// ===============================
function obrisiPost(id) {
    fetch(API_URL + '/' + id, {
        method: 'DELETE'
    });

    posts = posts.filter(post => post.id !== id);
    prikaziPostove();
}

// ===============================
// UI
// ===============================
function prikaziPostove() {
    postList.innerHTML = '';

    posts.forEach(post => {
        const li = document.createElement('li');

        li.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.body}</p>
            <div class="actions">
                <button class="edit">Izmeni</button>
                <button class="delete">Obriši</button>
            </div>
        `;

        li.querySelector('.delete').addEventListener('click', () => {
            obrisiPost(post.id);
        });

        li.querySelector('.edit').addEventListener('click', () => {
            titleInput.value = post.title;
            bodyInput.value = post.body;
            editId = post.id;
            button.textContent = "Izmeni";
        });

        postList.appendChild(li);
    });
}
