// ===== Theme Toggle =====
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-theme");
  themeToggle.textContent = body.classList.contains("dark-theme") ? "Switch to Day" : "Switch to Dark";
});

// ===== Students & Events Data =====
const data = {
  students: [
    { id: 1, name: "Dhyey", course: "CS", year: "2nd" },
    { id: 2, name: "Vishvesh", course: "CS", year: "2nd" },
    { id: 3, name: "Nilay", course: "CE", year: "2nd" },
    { id: 4, name: "Harshit", course: "DCE", year: "2nd" },
    { id: 5, name: "Het", course: "IT", year: "3rd" }
  ],
  events: [
    { id: 1, title: "Hackathon", date: "2025-10-15" },
    { id: 2, title: "Tech Talk", date: "2025-11-02" },
    { id: 3, title: "Workshop", date: "2025-11-20" }
  ]
};

// ===== Render Functions =====
function renderStudents() {
  const container = document.getElementById("students");
  container.innerHTML = data.students.map(s =>
    `<div class="card"><b>${s.name}</b><br>${s.course}, Year: ${s.year}</div>`
  ).join("");
}

function renderEvents() {
  const container = document.getElementById("events");
  container.innerHTML = data.events.map(e =>
    `<div class="card"><b>${e.title}</b><br>Date: ${e.date}</div>`
  ).join("");
}

// ===== Pagination =====
function paginate(array, page, limit) {
  const start = (page - 1) * limit;
  return array.slice(start, start + limit);
}

function renderPaginatedStudents(page = 1, limit = 2) {
  const paginatedData = paginate(data.students, page, limit);
  const container = document.getElementById("paginated");
  container.innerHTML = paginatedData.map(s => `<div class="card">${s.name} - ${s.course}</div>`).join("");

  const pageCount = Math.ceil(data.students.length / limit);
  const pagination = document.getElementById("pagination");
  pagination.innerHTML = "";
  for (let i = 1; i <= pageCount; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;
    btn.onclick = () => renderPaginatedStudents(i, limit);
    pagination.appendChild(btn);
  }
}

// ===== Country → State Dropdown =====
const countries = {
  "India": ["Gujarat", "Maharashtra", "Punjab"],
  "USA": ["California", "Texas", "New York"],
  "Canada": ["Ontario", "Quebec", "Alberta"]
};

function loadCountries() {
  const countrySelect = document.getElementById("country");
  Object.keys(countries).forEach(c => {
    const option = document.createElement("option");
    option.value = c;
    option.textContent = c;
    countrySelect.appendChild(option);
  });
}

document.getElementById("country").addEventListener("change", function() {
  const stateSelect = document.getElementById("state");
  stateSelect.innerHTML = `<option value="">Select State</option>`;
  if (this.value) {
    countries[this.value].forEach(state => {
      const option = document.createElement("option");
      option.value = state;
      option.textContent = state;
      stateSelect.appendChild(option);
    });
  }
});

// ===== CAPTCHA =====
let captchaText = "";
const canvas = document.getElementById("captchaCanvas");
const ctx = canvas.getContext("2d");

function generateCaptcha() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  captchaText = Math.random().toString(36).substring(2, 8);
  ctx.font = "28px Verdana";
  ctx.fillStyle = body.classList.contains("dark-theme") ? "#fff" : "#2c3e50";
  ctx.fillText(captchaText, 20, 35);
  for (let i = 0; i < 4; i++) {
    ctx.strokeStyle = "#e74c3c";
    ctx.beginPath();
    ctx.moveTo(Math.random()*150, Math.random()*50);
    ctx.lineTo(Math.random()*150, Math.random()*50);
    ctx.stroke();
  }
}

document.getElementById("captchaSubmit").addEventListener("click", () => {
  const input = document.getElementById("captchaInput").value;
  const result = document.getElementById("captchaResult");
  if (input === captchaText) {
    result.textContent = "✅ Captcha Matched!";
    result.style.color = "green";
  } else {
    result.textContent = "❌ Incorrect, try again!";
    result.style.color = "red";
    generateCaptcha();
  }
});

// ===== Initial Render =====
renderStudents();
renderEvents();
renderPaginatedStudents();
loadCountries();
generateCaptcha();

// regenerate captcha when theme toggles
themeToggle.addEventListener("click", generateCaptcha);
