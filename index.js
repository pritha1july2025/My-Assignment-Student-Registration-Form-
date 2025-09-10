// Get form and table references 

const studentForm = document.getElementById("studentForm");
const studentTable = document.querySelector("#studentTable tbody");

// Handle form submission 

    studentForm.addEventListener("submit", function (e) 
    {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const studentId = document.getElementById("student-id").value.trim();
    const email = document.getElementById("email").value.trim();
    const contact = document.getElementById("contact").value.trim();

    // Input validation 

    if (!/^[A-Za-z ]+$/.test(name)) {
        alert("Name must contain only letters.");
        return;
    } if (!/^[0-9]+$/.test(studentId)) {
        alert("Student ID must contain only numbers.");
        return;
    }
    if (!/^[0-9]{10}$/.test(contact)) {
        alert("Contact number must have at least 10 digits.");
        return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Invalid email format.");
        return;
    }
    addStudent({ name, studentId, email, contact });
    saveStudents();
    studentForm.reset();
});

// Function to add student row

function addStudent(student, index = null) {
    const row = document.createElement("tr");
    row.innerHTML = `
                      <td>${student.name}</td> 
                     <td>${student.studentId}</td> 
                     <td>${student.email}</td> 
                     <td>${student.contact}</td>
                     <td> 
                     <button onclick="editStudent(this)">Edit</button>
                      <button onclick="deleteStudent(this)">Delete</button> 
                      </td> `;
    if (index !== null) {
        studentTable.rows[index].replaceWith(row);
    }
    else {
        studentTable.appendChild(row);

    }
}

// Save students 
function saveStudents() {
    const students = [];
    document.querySelectorAll("#studentTable tbody tr").forEach(row => {
        const cells = row.querySelectorAll("td");
        students.push({
            name: cells[0].textContent,
            studentId: cells[1].textContent,
            email: cells[2].textContent,
            contact: cells[3].textContent
        });
    });
    localStorage.setItem("students", JSON.stringify(students));
}
// // Load students 
function loadStudents() {
    const students = JSON.parse(localStorage.getItem("students")) || [];
    students.forEach(student => addStudent(student));
}
// Delete student 
function deleteStudent(btn) {
    btn.closest("tr").remove();
    saveStudents();

}

// Edit student 
function editStudent(btn) {
    const row = btn.closest("tr");
    const cells = row.querySelectorAll("td");
    document.getElementById("name").value = cells[0].textContent;
    document.getElementById("student-id").value = cells[1].textContent;
    document.getElementById("email").value = cells[2].textContent;
    document.getElementById("contact").value = cells[3].textContent;
    // // Remove the old row before editing
    row.remove(); saveStudents();
}

