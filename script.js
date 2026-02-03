// ----------------------------
// Application State
// ----------------------------
let students = [];
let studyGroup = [];

// DOM
const studentTable = document.getElementById("studentTable");
const groupTable = document.getElementById("groupTable");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const total = document.getElementById("total");
const average = document.getElementById("average");

// ----------------------------
// Simulated Async Data Load
// ----------------------------
function loadStudents() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([
        { id: 1, name: "Aman", marks: 85 },
        { id: 2, name: "Riya", marks: 92 },
        { id: 3, name: "Kunal", marks: 78 },
        { id: 4, name: "Sneha", marks: 88 },
        { id: 5, name: "Arjun", marks: 90 }
      ]);
    }, 500);
  });
}

// ----------------------------
// Render Functions
// ----------------------------
function renderStudents(data) {
  studentTable.innerHTML = "";
  data.forEach(s => {
    studentTable.innerHTML += `
      <tr>
        <td>${s.name}</td>
        <td>${s.marks}</td>
        <td><button onclick="addToGroup(${s.id})">Add</button></td>
      </tr>
    `;
  });
}

function renderGroup() {
  groupTable.innerHTML = "";
  studyGroup.forEach(s => {
    groupTable.innerHTML += `
      <tr>
        <td>${s.name}</td>
        <td>
          <input type="number" value="${s.marks}" 
                 onchange="updateMarks(${s.id}, this.value)">
        </td>
        <td><button onclick="removeFromGroup(${s.id})">Remove</button></td>
      </tr>
    `;
  });
  updateStats();
}

// ----------------------------
// Core Logic
// ----------------------------
function addToGroup(id) {
  const student = students.find(s => s.id === id);
  if (!studyGroup.some(s => s.id === id)) {
    studyGroup.push({ ...student });
    renderGroup();
  }
}

function removeFromGroup(id) {
  studyGroup = studyGroup.filter(s => s.id !== id);
  renderGroup();
}

function updateMarks(id, newMarks) {
  const student = studyGroup.find(s => s.id === id);
  student.marks = Number(newMarks);
  updateStats();
}

// ----------------------------
// Statistics
// ----------------------------
function updateStats() {
  total.textContent = studyGroup.length;

  const avg =
    studyGroup.reduce((sum, s) => sum + s.marks, 0) /
    (studyGroup.length || 1);

  average.textContent = avg.toFixed(2);
}

// ----------------------------
// Search & Sort
// ----------------------------
function applyFilters() {
  let filtered = [...students];

  const query = searchInput.value.toLowerCase();
  if (query) {
    filtered = filtered.filter(s =>
      s.name.toLowerCase().includes(query)
    );
  }

  if (sortSelect.value === "asc") {
    filtered.sort((a, b) => a.marks - b.marks);
  } else if (sortSelect.value === "desc") {
    filtered.sort((a, b) => b.marks - a.marks);
  }

  renderStudents(filtered);
}

searchInput.addEventListener("input", applyFilters);
sortSelect.addEventListener("change", applyFilters);

// ----------------------------
// Init
// ----------------------------
async function init() {
  students = await loadStudents();
  renderStudents(students);
}

init();