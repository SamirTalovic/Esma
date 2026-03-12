const titleInput = document.querySelector("#title");
const trainerInput = document.querySelector("#trainer");
const bodyInput = document.querySelector("#body");
const button = document.querySelector(".btn");
const postList = document.querySelector(".post-list");
const searchInput = document.querySelector("#search");
const statusText = document.querySelector(".status");
const themeBtn = document.querySelector("#theme-btn");

const API_URL = "https://samirtal-002-site7.qtempurl.com/api/courses";
const THEME_KEY = "gym_theme";

let posts = [];
let editId = null;

function primeniTemu() {
  const tema = localStorage.getItem(THEME_KEY) || "light";

  if (tema === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "Light mode";
  } else {
    document.body.classList.remove("dark");
    themeBtn.textContent = "Dark mode";
  }
}

async function ucitajPlanove() {
  statusText.textContent = "Ucitavanje...";

  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    if (Array.isArray(data)) {
      posts = data;
    } else {
      posts = [];
    }

    prikaziPlanove();
    statusText.textContent = "Planovi ucitani";
  } catch (error) {
    statusText.textContent = "Greska: API nije dostupan";
  }
}

ucitajPlanove();

button.addEventListener("click", async function () {
  const title = titleInput.value.trim();
  const trainer = trainerInput.value.trim();
  const body = bodyInput.value.trim();
  const duration = Number(body);

  if (title === "" || trainer === "" || body === "") {
    alert("Sva polja su obavezna");
    return;
  }

  if (isNaN(duration) || duration <= 0) {
    alert("Trajanje mora biti broj veci od 0");
    return;
  }

  if (editId === null) {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title,
          instructor: trainer,
          duration: duration
        })
      });

      const newPost = await response.json();
      posts.unshift(newPost);
      statusText.textContent = "Plan dodat";
    } catch (error) {
      statusText.textContent = "Greska pri dodavanju";
    }
  } else {
    try {
      await fetch(API_URL + "/" + editId, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title,
          instructor: trainer,
          duration: duration
        })
      });

      posts = posts.map(function (post) {
        if (post.id === editId) {
          return {
            ...post,
            title: title,
            instructor: trainer,
            duration: duration
          };
        }
        return post;
      });

      editId = null;
      button.textContent = "Sacuvaj";
      statusText.textContent = "Plan izmenjen";
    } catch (error) {
      statusText.textContent = "Greska pri izmeni";
    }
  }

  titleInput.value = "";
  trainerInput.value = "";
  bodyInput.value = "";
  searchInput.value = "";
  prikaziPlanove();
});

function obrisiPlan(id) {
  const ok = confirm("Da li zelis da obrises plan?");
  if (!ok) return;

  fetch(API_URL + "/" + id, {
    method: "DELETE"
  });

  posts = posts.filter(function (post) {
    return post.id !== id;
  });

  prikaziPlanove();
  statusText.textContent = "Plan obrisan";
}

function prikaziPlanove() {
  const tekstPretrage = searchInput.value.toLowerCase();
  postList.innerHTML = "";

  const filtrirani = posts.filter(function (post) {
    const naziv = (post.title || "").toLowerCase();
    return naziv.includes(tekstPretrage);
  });

  if (filtrirani.length === 0) {
    postList.innerHTML = "<li>Nema planova za prikaz</li>";
    return;
  }

  filtrirani.forEach(function (post) {
    const li = document.createElement("li");
    const trener = post.instructor || "Nije uneto";
    const trajanje = post.duration || 0;

    li.innerHTML =
      "<h3>" + (post.title || "Bez naziva") + "</h3>" +
      "<p><b>Trener:</b> " + trener + "</p>" +
      "<p><b>Trajanje:</b> " + trajanje + " min</p>" +
      '<div class="actions">' +
      '<button class="edit">Izmeni</button>' +
      '<button class="delete">Obrisi</button>' +
      "</div>";

    li.querySelector(".delete").addEventListener("click", function () {
      obrisiPlan(post.id);
    });

    li.querySelector(".edit").addEventListener("click", function () {
      titleInput.value = post.title || "";
      trainerInput.value = post.instructor || "";
      bodyInput.value = post.duration || "";
      editId = post.id;
      button.textContent = "Izmeni";
      statusText.textContent = "Menjas plan";
    });

    postList.appendChild(li);
  });
}

searchInput.addEventListener("input", prikaziPlanove);

themeBtn.addEventListener("click", function () {
  const trenutno = localStorage.getItem(THEME_KEY) || "light";
  const novo = trenutno === "dark" ? "light" : "dark";
  localStorage.setItem(THEME_KEY, novo);
  primeniTemu();
});

primeniTemu();
