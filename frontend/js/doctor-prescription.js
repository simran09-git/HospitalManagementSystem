// =====================================
// SIDDHI LIFECARE
// DOCTOR PRESCRIPTION SYSTEM
// =====================================

const API_URL = "http://localhost:5000/api";

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("prescriptionForm");

    if (form) {
        form.addEventListener("submit", savePrescription);
    }

    loadDoctorPrescription();
});


// =====================================
// SAVE PRESCRIPTION TO MONGODB
// =====================================

async function savePrescription(e) {

    e.preventDefault();

    try {

        const doctor = JSON.parse(
            localStorage.getItem("currentUser")
        );

        if (!doctor || !doctor.doctor_id) {
            alert("Doctor login details not found. Please login again.");
            return;
        }

        const patientName = document.getElementById(
            "prescriptionPatient"
        ).value.trim();

        // Fetch patients from backend
        const patientResponse = await fetch(`${API_URL}/patients`);

        if (!patientResponse.ok) {
            throw new Error("Unable to fetch patient details");
        }

        const patients = await patientResponse.json();

        // Find patient using name
        const patient = patients.find(p =>
            String(p.name).trim().toLowerCase() ===
            patientName.toLowerCase()
        );

        if (!patient) {
            alert("Patient not found! Please enter the registered patient name.");
            return;
        }

        const prescription = {

            patient_id: patient.patient_id ?? patient.id,

            doctor_id: doctor.doctor_id,

            diagnosis: document.getElementById("diagnosis").value.trim(),

            medicine: document.getElementById("medicine").value.trim(),

            dosage: document.getElementById("dosage").value.trim(),

            duration: document.getElementById("duration").value.trim(),

            instructions: document.getElementById("instructions").value.trim(),

            symptoms: document.getElementById("symptoms").value.trim(),

            frequency: document.getElementById("frequency").value,

            followUp: document.getElementById("followUp").value,

            advice: document.getElementById("advice").value.trim(),

            age: document.getElementById("patientAge").value,

            bloodGroup: document.getElementById("bloodGroup").value.trim()

        };

        // Save prescription in MongoDB
        const response = await fetch(`${API_URL}/prescriptions/add`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(prescription)

        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Prescription save failed");
        }

        alert("Prescription Saved Successfully!");

        document.getElementById("prescriptionForm").reset();

        loadDoctorPrescription();

    } catch (error) {

        console.error("Prescription Save Error:", error);

        alert("Prescription could not be saved: " + error.message);

    }

}


// =====================================
// LOAD DOCTOR PRESCRIPTION HISTORY
// =====================================

async function loadDoctorPrescription() {

    const list = document.getElementById("prescriptionList");

    if (!list) return;

    const doctor = JSON.parse(
        localStorage.getItem("currentUser")
    );

    if (!doctor) return;

    try {

        list.innerHTML = "<p>Loading prescriptions...</p>";

        const response = await fetch(`${API_URL}/prescriptions`);

        if (!response.ok) {
            throw new Error("Unable to load prescriptions");
        }

        const prescriptions = await response.json();

        const data = prescriptions.filter(p =>
            String(p.doctor_id) === String(doctor.doctor_id)
        );

        list.innerHTML = "";

        if (data.length === 0) {

            list.innerHTML = `
                <div class="empty-state">
                    <i class="fa-solid fa-file-prescription"></i>
                    <h3>No Prescriptions</h3>
                </div>
            `;

            return;
        }

        data.forEach(p => {

            list.innerHTML += `

                <div class="doctor-appointment-card">

                    <h3>Patient: ${escapeHTML(p.patient_name)}</h3>

                    <p>Diagnosis: ${escapeHTML(p.diagnosis)}</p>

                    <p>Symptoms: ${escapeHTML(p.symptoms || "N/A")}</p>

                    <p>Medicine: ${escapeHTML(p.medicine)}</p>

                    <p>Dosage: ${escapeHTML(p.dosage)}</p>

                    <p>Frequency: ${escapeHTML(p.frequency || "N/A")}</p>

                    <p>Duration: ${escapeHTML(p.duration)}</p>

                    <p>Instructions: ${escapeHTML(p.instructions)}</p>

                    <p>Follow Up: ${escapeHTML(p.followUp || "N/A")}</p>

                    <p>Advice: ${escapeHTML(p.advice || "N/A")}</p>

                    <p>
                        Date:
                        ${p.prescription_date
                            ? new Date(p.prescription_date).toLocaleDateString("en-IN")
                            : "N/A"}
                    </p>

                    <span class="confirmed">Saved</span>

                </div>

            `;

        });

    } catch (error) {

        console.error("Prescription History Error:", error);

        list.innerHTML = "<p>Unable to load prescription history.</p>";

    }

}


// =====================================
// HTML SAFETY
// =====================================

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);

}