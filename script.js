// Final Employee Management System
const employeeForm = document.getElementById("employeeForm");
const employeeList = document.getElementById("employeeList");
const searchInput = document.getElementById("searchInput");
const totalEmployees = document.getElementById("totalEmployees");

const empId = document.getElementById("empId");
const empName = document.getElementById("empName");
const empEmail = document.getElementById("empEmail");
const empDepartment = document.getElementById("empDepartment");

const editIndex = document.getElementById("editIndex");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formTitle = document.getElementById("formTitle");

// Load employee data from Local Storage
let employees = JSON.parse(
    localStorage.getItem("employees")
) || [];

// Save employee data
function saveEmployees() {
    localStorage.setItem("employees", JSON.stringify(employees));
}

// Display employees
function displayEmployees(searchText = "") {

    employeeList.innerHTML = "";

    const filteredEmployees = employees
        .map((employee, index) => ({ employee, index }))
        .filter(item =>
            Object.values(item.employee).some(value =>
                String(value).toLowerCase().includes(searchText.toLowerCase())
            )
        );

    filteredEmployees.forEach(item => {

        const employee = item.employee;
        const index = item.index;

        const row = document.createElement("tr");

        [
            employee.id,
            employee.name,
            employee.email,
            employee.department
        ].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.addEventListener("click", () => editEmployee(index));

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () => deleteEmployee(index));

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        employeeList.appendChild(row);
    });

    totalEmployees.textContent =
        "Total Employees: " + employees.length;

    if (filteredEmployees.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 5;
        cell.textContent = "No employees found";

        row.appendChild(cell);
        employeeList.appendChild(row);
    }
}

// Add and Update Employee
employeeForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const employee = {
        id: empId.value.trim(),
        name: empName.value.trim(),
        email: empEmail.value.trim(),
        department: empDepartment.value
    };

    if (employees.some((item, index) =>
        item.id.toLowerCase() === employee.id.toLowerCase() &&
        index !== Number(editIndex.value)
    )) {
        alert("Employee ID already exists!");
        return;
    }

    if (editIndex.value === "") {

        employees.push(employee);
        alert("Employee Added Successfully!");

    } else {

        employees[Number(editIndex.value)] = employee;
        alert("Employee Updated Successfully!");

    }

    saveEmployees();
    displayEmployees();
    resetForm();
});

// Edit Employee
function editEmployee(index) {

    const employee = employees[index];

    empId.value = employee.id;
    empName.value = employee.name;
    empEmail.value = employee.email;
    empDepartment.value = employee.department;

    editIndex.value = index;

    formTitle.textContent = "Update Employee";
    submitBtn.textContent = "Update Employee";
    cancelBtn.hidden = false;
}

// Delete Employee
function deleteEmployee(index) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this employee?"
    );

    if (confirmDelete) {

        employees.splice(index, 1);

        saveEmployees();
        displayEmployees();

        resetForm();

        alert("Employee Deleted Successfully!");
    }
}

// Reset Form
function resetForm() {

    employeeForm.reset();

    editIndex.value = "";

    formTitle.textContent = "Add New Employee";
    submitBtn.textContent = "Add Employee";

    cancelBtn.hidden = true;
}

// Cancel Edit
cancelBtn.addEventListener("click", resetForm);

// Search Employee
searchInput.addEventListener("input", function() {

    displayEmployees(searchInput.value);

});

// Initial display
displayEmployees();
// Employee Feature Branch