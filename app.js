var selectedRow = null;

//Show alert

function showAlert(message, className) {
  const div = document.createElement("div");
  div.className = `alert alert-${className}`;
  div.appendChild(document.createTextNode(message));
  const container = document.querySelector(".container");
  const main = document.querySelector(".main");
  container.insertBefore(div, main);
  setTimeout(() => document.querySelector(".alert").remove(), 3000);
}

//Clear Fields

function clearFields() {
  document.querySelector("#firstName").value = "";
  document.querySelector("#lastName").value = "";
  document.querySelector("#rollNumber").value = "";
}

// Function to save data to localStorage
function saveDataToLocalStorage() {
  const rows = document.querySelectorAll("#student-list tr");
  const data = [];
  rows.forEach((row) => {
    const firstName = row.children[0].textContent;
    const lastName = row.children[1].textContent;
    const rollNumber = row.children[2].textContent;
    data.push({ firstName, lastName, rollNumber });
  });
  localStorage.setItem("students", JSON.stringify(data));
}

// Function to load data from localStorage
function loadDataFromLocalStorage() {
  const data = JSON.parse(localStorage.getItem("students")) || [];
  const list = document.querySelector("#student-list");
  data.forEach((student) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${student.firstName}</td>
      <td>${student.lastName}</td>
      <td>${student.rollNumber}</td>
      <td>
        <button class="btn btn-warning btn-sm edit-btn">Edit</button>
        <button class="btn btn-danger btn-sm delete-btn">Delete</button>
      </td>
    `;
    list.appendChild(row);
  });
}

//Add Data

document.querySelector("#student-form").addEventListener("submit", (e) => {
  e.preventDefault();

  const firstName = document.querySelector("#firstName").value;
  const lastName = document.querySelector("#lastName").value;
  const rollNumber = document.querySelector("#rollNumber").value;

  if (firstName == "" || lastName == "" || rollNumber == "") {
    showAlert("Please fill in all fields", "danger");
  } else {
    if (selectedRow == null) {
      const list = document.querySelector("#student-list");
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${firstName}</td>
        <td>${lastName}</td>
        <td>${rollNumber}</td>
        <td>
          <button class="btn btn-warning btn-sm edit-btn">Edit</button>
          <button class="btn btn-danger btn-sm delete-btn">Delete</button>
        </td>
      `;
      list.appendChild(row);
      showAlert("Student Data Added", "success");
    } else {
      selectedRow.children[0].textContent = firstName;
      selectedRow.children[1].textContent = lastName;
      selectedRow.children[2].textContent = rollNumber;
      showAlert("Student Data Updated", "info");
      selectedRow = null;
    }
    clearFields();
    saveDataToLocalStorage();
  }
});

//Edit Data
document.querySelector("#student-list").addEventListener("click", (e) => {
  const target = e.target;
  if (target.classList.contains("delete-btn")) {
    target.parentElement.parentElement.remove();
    showAlert("Student Data Deleted", "danger");
    saveDataToLocalStorage();
  } else if (target.classList.contains("edit-btn")) {
    selectedRow = target.parentElement.parentElement;
    document.querySelector("#firstName").value =
      selectedRow.children[0].textContent;
    document.querySelector("#lastName").value =
      selectedRow.children[1].textContent;
    document.querySelector("#rollNumber").value =
      selectedRow.children[2].textContent;
  }
});

// Load data from localStorage on page load
document.addEventListener("DOMContentLoaded", loadDataFromLocalStorage);
