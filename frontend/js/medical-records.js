// ======================================
// SIDDHI LIFECARE - ADMIN MEDICAL RECORDS
// ======================================

const API_URL = "http://localhost:5000/api/medical-records";

let records = [];


// LOAD MEDICAL RECORDS
document.addEventListener("DOMContentLoaded", () => {
    loadMedicalRecords();

    const search = document.getElementById("searchRecord");

    if (search) {
        search.addEventListener("input", searchRecords);
    }
});


// FETCH RECORDS FROM MONGODB
async function loadMedicalRecords() {

    const body = document.getElementById("recordBody");

    if (!body) return;

    body.innerHTML = `
        <tr>
            <td colspan="7">Loading Medical Records...</td>
        </tr>
    `;

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch medical records");
        }

        records = await response.json();

        displayRecords();

    } catch (error) {

        console.error("Medical Records Error:", error);

        body.innerHTML = `
            <tr>
                <td colspan="7">
                    Unable to load Medical Records.
                    Please check backend server.
                </td>
            </tr>
        `;
    }
}


// DISPLAY RECORDS
function displayRecords(data = records) {

    const body = document.getElementById("recordBody");

    if (!body) return;

    body.innerHTML = "";

    if (data.length === 0) {

        body.innerHTML = `
            <tr>
                <td colspan="7">
                    No Medical Records Available
                </td>
            </tr>
        `;

        return;
    }

    data.forEach((record) => {

        const row = document.createElement("tr");

        const date = record.record_date
            ? new Date(record.record_date).toLocaleDateString("en-IN")
            : "-";

        row.innerHTML = `
            <td>${record.record_id ?? "N/A"}</td>
            <td>${escapeHTML(record.patient)}</td>
            <td>${escapeHTML(record.doctor)}</td>
            <td>${escapeHTML(record.diagnosis)}</td>
            <td>${escapeHTML(record.treatment)}</td>
            <td>${date}</td>
            <td>
                <button class="view"
                    onclick="viewRecord('${record.record_id}')">
                    View
                </button>
            </td>
        `;

        body.appendChild(row);
    });
}


// VIEW RECORD
function viewRecord(recordId) {

    const record = records.find(
        r => String(r.record_id) === String(recordId)
    );

    if (!record) return;

    alert(
        "Siddhi LifeCare Hospital\n\n" +
        "Patient: " + (record.patient || "N/A") + "\n" +
        "Doctor: " + (record.doctor || "N/A") + "\n" +
        "Diagnosis: " + (record.diagnosis || "N/A") + "\n" +
        "Treatment: " + (record.treatment || "N/A") + "\n" +
        "Notes: " + (record.notes || "N/A")
    );
}


// SEARCH RECORDS
function searchRecords() {

    const search = document.getElementById("searchRecord");

    const value = search.value.toLowerCase();

    const filteredRecords = records.filter(record => {

        return [
            record.record_id,
            record.patient,
            record.doctor,
            record.diagnosis,
            record.treatment
        ].some(item =>
            String(item || "").toLowerCase().includes(value)
        );

    });

    displayRecords(filteredRecords);
}


// SAFE HTML TEXT
function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}