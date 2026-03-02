const addTaskBtn = document.getElementById("addTaskBtn");
const formContainer = document.getElementById("formContainer");
const closeBtn = document.getElementById("closeBtn");
const addToListBtn = document.getElementById("addToListBtn");
const clearBtn = document.getElementById("clearBtn");
const taskTable = document.getElementById("taskTable");


addTaskBtn.addEventListener("click", function () {
    formContainer.style.display = "block";
});


closeBtn.addEventListener("click", function () {
    formContainer.style.display = "none";
});

clearBtn.addEventListener("click", function () {
    document.getElementById("memberName").value = "";
    document.getElementById("taskDesc").value = "";
    document.getElementById("priority").value = "";
    document.getElementById("dueDate").value = "";
});


addToListBtn.addEventListener("click", function () {


    const memberName = document.getElementById("memberName").value.trim();
    const taskDesc = document.getElementById("taskDesc").value.trim();
    const priority = document.getElementById("priority").value;
    const dueDate = document.getElementById("dueDate").value;

    if (memberName === "" || taskDesc === "" || priority === "" || dueDate === "") {
        alert("Please fill all fields");
        return;
    }

    const row = taskTable.insertRow(-1);

    row.insertCell(0).innerText = memberName;
    row.insertCell(1).innerText = taskDesc;
    row.insertCell(2).innerText = priority;
    row.insertCell(3).innerText = dueDate;

    const actionCell = row.insertCell(4);

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.onclick = function () {
        row.remove();
    };

    actionCell.appendChild(deleteBtn);
    formContainer.style.display = "none";


    document.getElementById("memberName").value = "";
    document.getElementById("taskDesc").value = "";
    document.getElementById("priority").value = "";
    document.getElementById("dueDate").value = "";
});