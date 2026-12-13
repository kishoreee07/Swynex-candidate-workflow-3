# Task 03 – Integrate Recruiter Dashboard

## Purpose
Build a recruiter dashboard for the fictional recruitment portal. The dashboard provides application status filters and a recruiter review panel, using the supplied 24 synthetic records.

## Open the dashboard
1. Extract the ZIP file.
2. Open `index.html` in Chrome, Edge, or Firefox.
3. Use the status filter (All, Pending, Open, Closed), reviewer-role filter, or search box.
4. Select any application row to view its record in the Recruiter Review panel.

No server or package installation is required. The application records and dashboard logic are provided in `script.js` for this self-contained demo.

## Fields shown
`application_id`, `role`, `status`, `submitted_date`, `reviewer_role`.
The supplied `submitted_date` values are labels such as `Submitted Date 1`, so the dashboard displays them as supplied without converting them.

## Input-to-output workflow
- Original/working input: `practice-data.csv` (24 synthetic records).
- Field reference: `data-dictionary.csv`.
- Dashboard output: `index.html` with dedicated `styles.css` and `script.js` files.
- Validation: `validation-results.csv` and `validation-evidence.txt`.

## Assumptions and limitations
- Data is fictional practice data, not real applicant information.
- Status filter options are based on the values present in the sample: pending, open, closed.
- This is a front-end demonstration; it does not connect to the Task 2 Flask API or a live database.
- The review panel is read-only; it does not approve, reject, or edit applications.
- The dashboard is intended for local demonstration, not production deployment.
