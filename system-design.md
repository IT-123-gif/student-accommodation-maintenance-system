
# System Design

## 1. System Overview
The Student Accommodation Maintenance System is a simple web application created using HTML, CSS and JavaScript.

## 2. System Architecture
The prototype uses three main files:

- `index.html` – Provides the structure of the webpage and maintenance report form.
- `css/style.css` – Controls the appearance and layout of the webpage.
- `script.js` – Handles form submission, displaying reports, updating status and deleting reports.

## 3. User Workflow
1. The student opens the maintenance system.
2. The student enters their room number.
3. The student selects a problem type.
4. The student writes a problem description.
5. The student submits the report.
6. The report appears in the Maintenance Reports section.
7. The report status can be updated.
8. The report can be deleted.

## 4. Data Storage
The prototype uses the browser's localStorage to store maintenance reports.

This allows reports to remain available in the same browser storage context after refreshing the page. The data is not stored in a shared online database.

## 5. Design Limitations
- There is no user authentication.
- Reports are stored locally in the browser.
- Maintenance staff cannot access reports from another device.
- The system is a prototype and not a production accommodation service.
