//chap 49-52
//question 1
function expand() {
    var fullPeragraph = "Suppose in your webpage there is content area in whichyou have entered your item details, but user can only see some details on first look. When user clicks on “Read more” button, full detail of that particular item will be displayed."
    document.getElementById("pera").innerHTML = fullPeragraph;
}
//question 3
let students = [];
let editIndex = -1;

function addStudent() {
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;
    let course = document.getElementById("course").value;

    if (name === "" || age === "" || course === "") {
        alert("Fill all fields");
        return;
    }

    students.push({ name, age, course });
    displayData();
    clearForm();
}

function displayData() {
    let table = document.getElementById("tableBody");
    table.innerHTML = "";

    students.forEach((student, index) => {
        table.innerHTML += `
        <tr>
          <td>${student.name}</td>
          <td>${student.age}</td>
          <td>${student.course}</td>
          <td>
            <button onclick="editStudent(${index})">Edit</button>
            <button onclick="deleteStudent(${index})">Delete</button>
          </td>
        </tr>
      `;
    });
}

function deleteStudent(index) {
    students.splice(index, 1);
    displayData();
}

function editStudent(index) {
    let student = students[index];

    document.getElementById("name").value = student.name;
    document.getElementById("age").value = student.age;
    document.getElementById("course").value = student.course;

    editIndex = index;

    document.getElementById("updateBtn").style.display = "inline";
}

function updateStudent() {
    students[editIndex] = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        course: document.getElementById("course").value
    };

    displayData();
    clearForm();

    document.getElementById("updateBtn").style.display = "none";
}

function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("course").value = "";
}
//question 1
function showData() {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var password = document.getElementById("password").value;

  document.getElementById("result").innerHTML =
    "Name: " + name + "<br>" +
    "Email: " + email + "<br>" +
    "Password: " + password;
}