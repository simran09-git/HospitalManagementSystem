// ======================================
// SIDDHI LIFECARE
// ADMIN PRESCRIPTION MANAGEMENT
// ======================================

const API_URL = "http://localhost:5000/api/prescriptions";

let prescriptions = [];


// ======================================
// LOAD PRESCRIPTIONS
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    loadPrescriptions();

    const search = document.getElementById("searchPrescription");

    if (search) {
        search.addEventListener("input", searchPrescriptions);
    }

});


// ======================================
// FETCH DATA FROM MONGODB
// ======================================

async function loadPrescriptions() {

    const body = document.getElementById("prescriptionBody");

    if (!body) return;

    body.innerHTML = `
        <tr>
            <td colspan="7">Loading prescriptions...</td>
        </tr>
    `;

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch prescriptions");
        }

        prescriptions = await response.json();

        displayPrescriptions();

    } catch (error) {

        console.error("Prescription Error:", error);

        body.innerHTML = `
            <tr>
                <td colspan="7">Unable to load prescriptions.</td>
            </tr>
        `;

    }

}


// ======================================
// DISPLAY PRESCRIPTIONS
// ======================================

function displayPrescriptions(data = prescriptions) {

    const body = document.getElementById("prescriptionBody");

    if (!body) return;

    body.innerHTML = "";

    if (data.length === 0) {

        body.innerHTML = `
            <tr>
                <td colspan="7">No Prescriptions Available</td>
            </tr>
        `;

        return;
    }

    data.forEach((p, index) => {

        const medicine = Array.isArray(p.medicine)
            ? p.medicine.map(m => m.name || m).join(", ")
            : (p.medicine || "N/A");

        const date = p.prescription_date
            ? new Date(p.prescription_date).toLocaleDateString("en-IN")
            : "-";

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(p.prescription_id)}</td>
            <td>${escapeHTML(p.patient_name)}</td>
            <td>${escapeHTML(p.doctor_name)}</td>
            <td>${escapeHTML(p.diagnosis)}</td>
            <td>${escapeHTML(medicine)}</td>
            <td>${date}</td>
            <td>
                <button class="view" onclick="viewPrescription(${index})">
                    View
                </button>
            </td>
        `;

        body.appendChild(row);

    });

}


// ======================================
// VIEW PRESCRIPTION
// ======================================

function viewPrescription(index) {

    const p = prescriptions[index];

    if (!p) return;

    alert(
        "Siddhi LifeCare Hospital\n\n" +
        "Prescription ID: " + p.prescription_id +
        "\nPatient: " + p.patient_name +
        "\nDoctor: " + p.doctor_name +
        "\nDiagnosis: " + p.diagnosis +
        "\nMedicine: " + p.medicine +
        "\nDosage: " + p.dosage +
        "\nDuration: " + p.duration +
        "\nInstructions: " + p.instructions
    );

}


// ======================================
// SEARCH PRESCRIPTIONS
// ======================================

function searchPrescriptions() {

    const value = document
        .getElementById("searchPrescription")
        .value.toLowerCase();

    const filtered = prescriptions.filter(p => {

        return [
            p.prescription_id,
            p.patient_name,
            p.doctor_name,
            p.diagnosis,
            p.medicine
        ].some(item =>
            String(item || "").toLowerCase().includes(value)
        );

    });

    displayPrescriptions(filtered);

}


// ======================================
// SAFE HTML
// ======================================

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);

}