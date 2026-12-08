
# Software Testing

## 1. Testing Approach
The Student Accommodation Maintenance System was tested manually using a web browser.

## 2. Test Cases

| Test ID | Test Description | Expected Result | Report disappeared after refresh | Fail |
|---|---|---|---|---|
| TC01 | Submit a maintenance report with all fields completed | Report appears in the reports section | Report appeared | Pass |
| TC02 | Submit a report without completing required fields | Browser prevents submission | Browser displayed a required-field message | Pass |
| TC03 | Change report status to In Progress | Status changes successfully | Status changed to In Progress | Pass |
| TC04 | Change report status to Resolved | Status changes successfully | Status changed to Resolved | Pass |
| TC05 | Delete a maintenance report | Report is removed from the list | Report was deleted | Pass |
| TC06 | Refresh the webpage | Saved reports remain available in the same browser storage context | Report remained visible after refresh | Pass |

## 3. Testing Limitations
- Testing was performed manually.
- The prototype has not been tested with multiple users.
- There is no shared online database.
- Performance and security testing are outside the current prototype scope.

## 4. Evaluation
The prototype demonstrates the main maintenance reporting workflow. Further development would be required before it could be used as a real accommodation maintenance service.
