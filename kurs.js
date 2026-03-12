const API_URL = "https://samirtal-002-site7.qtempurl.com/api/courses"; // prilagodi port

const form = document.getElementById("courseForm");
const coursesDiv = document.getElementById("courses");

const idInput = document.getElementById("courseId");
const titleInput = document.getElementById("title");
const instructorInput = document.getElementById("instructor");
const durationInput = document.getElementById("duration");

// ========================
// LOAD COURSES
// ========================
async function loadCourses() {
    coursesDiv.innerHTML = "";
    const response = await fetch(API_URL);
    const data = await response.json();

    data.forEach(course => {
        const div = document.createElement("div");
        div.className = "course";

        div.innerHTML = `
            <h3>${course.title}</h3>
            <p>Instruktor: ${course.instructor}</p>
            <p>Trajanje: ${course.duration} sati</p>
            <button class="edit" onclick="editCourse(${course.id}, '${course.title}', '${course.instructor}', ${course.duration})">Edit</button>
            <button class="delete" onclick="deleteCourse(${course.id})">Delete</button>
        `;

        coursesDiv.appendChild(div);
    });
}

// ========================
// CREATE / UPDATE
// ========================
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const course = {
        title: titleInput.value,
        instructor: instructorInput.value,
        duration: Number(durationInput.value)
    };

    if (idInput.value === "") {
        // CREATE
        await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(course)
        });
    } else {
        // UPDATE
        await fetch(`${API_URL}/${idInput.value}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(course)
        });
    }

    form.reset();
    idInput.value = "";
    loadCourses();
});

// ========================
// EDIT
// ========================
function editCourse(id, title, instructor, duration) {
    idInput.value = id;
    titleInput.value = title;
    instructorInput.value = instructor;
    durationInput.value = duration;
}

// ========================
// DELETE
// ========================
async function deleteCourse(id) {
    if (!confirm("Da li ste sigurni?")) return;

    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    loadCourses();
}

// INIT
loadCourses();
