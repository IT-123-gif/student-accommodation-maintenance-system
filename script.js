let editingItem = null;
function addAssignment() {
    const name = document.getElementById("assignmentName").value;
    const deadline = document.getElementById("deadline").value;
    const priority = document.getElementById("priority").value;

   
    if (name === "" || deadline === "") {
        alert("Please enter an assignment name and deadline.");
        return;
    }

    const list = document.getElementById("assignmentList");

    const item = document.createElement("li");
    item.dataset.name = name;
   item.textContent = name + " | Deadline: " + deadline + " | Priority: " + priority;
    const daysLeft = Math.ceil((new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24));
    item.textContent += " | Days left: " + daysLeft;
const today = new Date().toISOString().split("T")[0];

if (deadline < today) {
    item.style.borderLeft = "5px solid red";
    item.style.color = "red";
}
    if (priority === "High") {
   item.style.borderLeft = "5px solid red";
item.style.color = "red";
}
    if (editingItem) {
    editingItem.textContent = item.textContent;
    editingItem.style.borderLeft = item.style.borderLeft;
    editingItem.style.color = item.style.color;
    editingItem = null;
} else {
    list.appendChild(item);
}
    saveAssignments();
if (editingItem === null) {
    alert("Assignment added successfully!");
} else {
    alert("Assignment updated successfully!");
}
    const deleteButton = document.createElement("button");
deleteButton.textContent = "Delete";

deleteButton.onclick = function() {
    if (confirm("Delete this assignment?")) {
    item.remove();
    saveAssignments();
}
    saveAssignments();
};

item.appendChild(deleteButton);
const editButton = document.createElement("button");
editButton.textContent = "Edit";

editButton.onclick = function() {
    editingItem = item;
    document.getElementById("assignmentName").value = name;
    document.getElementById("deadline").value = deadline;
    saveAssignments();
};

item.appendChild(editButton);
const completeButton = document.createElement("button");
completeButton.textContent = "Completed";
item.classList.add("assignment");

completeButton.onclick = function() {
    item.classList.toggle("completed");
    item.style.textDecoration = "line-through";
    saveAssignments();
};
item.appendChild(completeButton);
    document.getElementById("assignmentName").value = "";
    document.getElementById("deadline").value = "";
}
function saveAssignments() {
    localStorage.setItem("assignments", document.getElementById("assignmentList").innerHTML);
    updateDashboard();
}

function loadAssignments() {
    const saved = localStorage.getItem("assignments");

    if (saved) {
        document.getElementById("assignmentList").innerHTML = saved;
    }
}

loadAssignments();
updateDashboard();
let hideCompleted = false;

document.getElementById("toggleCompleted").onclick = function() {
    hideCompleted = !hideCompleted;

    document.querySelectorAll(".assignment").forEach(function(item) {
        if (item.classList.contains("completed")) {
            item.style.display = hideCompleted ? "none" : "block";
        }
    });

    this.textContent = hideCompleted ? "Show Completed" : "Hide Completed";
};
document.getElementById("sortDeadline").onclick = function() {
    const list = document.getElementById("assignmentList");
    const items = Array.from(list.children);

    items.sort(function(a, b) {
        const dateA = new Date(a.textContent.match(/Deadline: ([\d-]+)/)[1]);
        const dateB = new Date(b.textContent.match(/Deadline: ([\d-]+)/)[1]);

        return dateA - dateB;
    });

    items.forEach(function(item) {
        list.appendChild(item);
    });
};
function clearAllAssignments() {
    function filterAssignments() {
    const selectedPriority = document.getElementById("priorityFilter").value;
    const items = document.querySelectorAll("#assignmentList li");

    items.forEach(function(item) {
        if (selectedPriority === "All" || item.textContent.includes("Priority: " + selectedPriority)) {
            item.style.display = "";
        } else {
            item.style.display = "none";
        }
    });
}
    if (confirm("Clear all assignments?")) {
        document.getElementById("assignmentList").innerHTML = "";
        saveAssignments();
        alert("All assignments cleared!");
    }
}
function filterAssignments() {
    const selectedPriority = document.getElementById("priorityFilter").value;
    const items = document.getElementById("assignmentList").children;

    for (let item of items) {
        if (selectedPriority === "All" || item.textContent.includes("Priority: " + selectedPriority)) {
            item.style.display = "";
        } else {
            item.style.display = "none";
        }
    }
}
function updateDashboard() {
    const items = document.getElementById("assignmentList").children;
    let completed = 0;
    let overdue = 0;

    for (let item of items) {
        if (item.classList.contains("completed")) {
            completed++;
        }

        if (item.textContent.includes("Days left: -")) {
            overdue++;
        }
    }

    document.getElementById("totalCount").textContent = items.length;
    document.getElementById("completedCount").textContent = completed;
    document.getElementById("pendingCount").textContent = items.length - completed;
    document.getElementById("overdueCount").textContent = overdue;
}

document.getElementById("searchAssignment").addEventListener("input", function () {
    const searchText = this.value.toLowerCase();
    const assignments = document.querySelectorAll("#assignmentList li");

    assignments.forEach(function (item) {
        const name = item.dataset.name || item.textContent;
        item.style.display = name.toLowerCase().includes(searchText) ? "" : "none";
    });
    const visibleAssignments = Array.from(assignments).some(item => item.style.display !== "none");

document.getElementById("noResults").style.display =
    visibleAssignments ? "none" : "block";
});

  