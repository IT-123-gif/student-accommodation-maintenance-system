
const form = document.getElementById("maintenanceForm");
const reportsList = document.getElementById("reportsList");
const statusFilter = document.getElementById("statusFilter");
function updateDashboard() {
    document.getElementById("totalReports").textContent = reports.length;

    document.getElementById("pendingReports").textContent =
        reports.filter(report => report.status === "Pending").length;

    document.getElementById("progressReports").textContent =
        reports.filter(report => report.status === "In Progress").length;

    document.getElementById("resolvedReports").textContent =
        reports.filter(report => report.status === "Resolved").length;
}
let reports = JSON.parse(localStorage.getItem("maintenanceReports")) || [];

function saveReports() {
    localStorage.setItem("maintenanceReports", JSON.stringify(reports));
}

function displayReports() {
    reportsList.innerHTML = "";

    if (reports.length === 0) {
        reportsList.textContent = "No maintenance reports yet.";
        return;
    }

   const filterValue = statusFilter.value;
const filteredReports = reports.filter(report =>
    filterValue === "All" || report.status === filterValue
);

filteredReports.forEach(function(report) {
        const card = document.createElement("div");
        card.className = "report-card";

        const details = document.createElement("p");
        details.textContent =
            "Room: " + report.room +
            " | Problem: " + report.type +
            " | Description: " + report.description;

        const statusLabel = document.createElement("label");
        statusLabel.textContent = "Status: ";
      statusLabel.className = "status-label " + report.status.toLowerCase().replace(" ", "-");
statusLabel.textContent = "Status: " + report.status;
        const status = document.createElement("select");

        ["Pending", "In Progress", "Resolved"].forEach(function(value) {
            const option = document.createElement("option");
            option.value = value;
            option.textContent = value;
            status.appendChild(option);
        });

        status.value = report.status;

        status.addEventListener("change", function() {
            report.status = status.value;
            saveReports();
            updateDashboard();
        });

        statusLabel.appendChild(status);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            reports = reports.filter(function(item) {
                return item.id !== report.id;
            });

            saveReports();
            displayReports();
            updateDashboard();
        });

        card.appendChild(details);
        card.appendChild(statusLabel);
        card.appendChild(deleteButton);
        reportsList.appendChild(card);
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const report = {
        id: Date.now(),
        room: document.getElementById("room").value.trim(),
        type: document.getElementById("type").value,
        description: document.getElementById("description").value.trim(),
        status: "Pending"
    };

    reports.push(report);
    saveReports();
    displayReports();
    updateDashboard();
    form.reset();
});

displayReports();
updateDashboard();
