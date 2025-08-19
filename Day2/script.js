// ====== Variables & Alerts =======
let nameVar = "Ramya";
function showVariable() {
  document.getElementById(
    "var-demo"
  ).innerText = `Hello, ${nameVar}! This is a variable demo`;
}
// ==== Functions ====
function greet(name) {
  document.getElementById(
    "greet-output"
  ).innerText = `Hi, ${name}! Welcome to JavaScript Day 2.`;
}
//  ========== DOM Interaction ========
function displayInput() {
  let userInput = document.getElementById("user-input").value;
  document.getElementById(
    "display-output"
  ).innerText = `You typed ${userInput}`;
}
// ===== OOPs In JavaScript =======
class Student {
  constructor(name, course) {
    // Properties or Attribites
    this.name = name;
    this.course = course;
  }
  getInfo() {
    return `${this.name} is learning ${this.course}`;
  }
}
let students = []; // Empty Array
function addRandomStudent() {
  const courses = ["HTML", "CSS", "JavaScript", "BootStrap"];
  const names = ["Bhoomika", "Divya", "Aman", "Nikhil"];
  let randomName = names[Math.floor(Math.random() * names.length)];
  let randomCourse = courses[Math.floor(Math.random() * courses.length)];
  let newStudent = new Student(randomName, randomCourse);
  students.push(newStudent); // To insert element into array
  renderStudents();
}
function renderStudents() {
  let container = document.getElementById("student-cards");
  container.innerHTML = "";
  students.forEach((stu, index) => {
    let card = document.createElement("div");
    card.className = "student-card";
    card.innerHTML = `
    <h3>${stu.name}</h3>
    <p>${stu.getInfo()}</p>
    <button onclick="deleteStudent(${index})">Delete</button>
    `;
    container.appendChild(card);
  });
}
function deleteStudent(index) {
  students.splice(index, 1);
  renderStudents();
}
