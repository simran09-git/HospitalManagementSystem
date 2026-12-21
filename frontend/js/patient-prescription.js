// =====================================
// PATIENT PREMIUM PRESCRIPTION - MONGODB
// =====================================

async function loadPatientPrescription() {

    let box = document.getElementById("patientPrescription");

    if (!box) return;

    let patient = getPatient();

    if (!patient) return;

    try {

        const response = await fetch(
            `http://localhost:5000/api/prescriptions/patient/${patient.patient_id}`
        );

        if (!response.ok) {
            throw new Error("Failed to load prescription");
        }

        const prescriptions = await response.json();

        if (!prescriptions || prescriptions.length === 0) {

            box.innerHTML = `
                <div class="empty-state">

                    <i class="fa-solid fa-file-prescription"></i>

                    <h3>
                        No Prescription Available
                    </h3>

                    <p>
                        Doctor has not uploaded prescription yet.
                    </p>

                </div>
            `;

            return;
        }

        // Latest prescription
        const myPrescription =
            prescriptions[prescriptions.length - 1];


        // ==============================
        // MEDICINE TABLE
        // ==============================

        let medicineHTML = "";

        let medicineList =
            myPrescription.medicines ||
            [
                {
                    name: myPrescription.medicine || "N/A",
                    dose: myPrescription.dosage || "N/A",
                    frequency: myPrescription.frequency || "N/A",
                    duration: myPrescription.duration || "N/A"
                }
            ];


        medicineList.forEach(m => {

            medicineHTML += `
                <tr>

                    <td>
                        ${m.name || "N/A"}
                    </td>

                    <td>
                        ${m.dose || "N/A"}
                    </td>

                    <td>
                        ${m.frequency || "N/A"}
                    </td>

                    <td>
                        ${m.duration || "N/A"}
                    </td>

                </tr>
            `;

        });


        // ==============================
        // PRESCRIPTION DISPLAY
        // ==============================

        box.innerHTML = `

            <div class="invoice-card">


                <div class="invoice-header">

                    <div>

                        <h2>
                            Siddhi LifeCare Hospital
                        </h2>

                        <p>
                            Digital Prescription
                        </p>

                    </div>


                    <div>

                        <p>
                            Date:
                            ${
                                myPrescription.prescription_date
                                ? new Date(
                                    myPrescription.prescription_date
                                  ).toLocaleDateString()
                                : "N/A"
                            }
                        </p>

                    </div>

                </div>


                <div class="patient-bill-info">

                    <h3>
                        Patient Details
                    </h3>

                    <p>
                        Name:
                        ${patient.name || "N/A"}
                    </p>

                    <p>
                        Age:
                        ${patient.age || "N/A"}
                    </p>

                    <p>
                        Blood Group:
                        ${patient.bloodGroup || "N/A"}
                    </p>

                </div>


                <div class="medical-box">

                    <h2>
                        Doctor Details 👨‍⚕️
                    </h2>

                    <p>
                        ${myPrescription.doctor_name || "N/A"}
                    </p>

                </div>


                <div class="medical-box">

                    <h2>
                        Diagnosis
                    </h2>

                    <p>
                        ${myPrescription.diagnosis || "N/A"}
                    </p>

                </div>


                <div class="medical-box">

                    <h2>
                        Symptoms
                    </h2>

                    <p>
                        ${myPrescription.symptoms || "N/A"}
                    </p>

                </div>


                <div class="medical-box">

                    <h2>
                        Medicines 💊
                    </h2>


                    <table class="bill-table">

                        <tr>

                            <th>
                                Medicine
                            </th>

                            <th>
                                Dosage
                            </th>

                            <th>
                                Frequency
                            </th>

                            <th>
                                Duration
                            </th>

                        </tr>


                        ${medicineHTML}

                    </table>

                </div>


                <div class="medical-box">

                    <h2>
                        Doctor Instructions
                    </h2>

                    <p>
                        ${myPrescription.instructions || "N/A"}
                    </p>

                </div>


                <div class="medical-box">

                    <h2>
                        Follow Up
                    </h2>

                    <p>
                        ${myPrescription.followUp || "Not Mentioned"}
                    </p>

                </div>


                <div class="medical-box">

                    <h2>
                        Doctor Advice
                    </h2>

                    <p>
                        ${myPrescription.advice || "N/A"}
                    </p>

                </div>


                <button
                    class="download-btn"
                    onclick="window.print()"
                >

                    <i class="fa-solid fa-print"></i>

                    Print Prescription

                </button>


            </div>

        `;

    } catch (error) {

        console.error(
            "Prescription loading error:",
            error
        );

        box.innerHTML = `
            <div class="empty-state">

                <i class="fa-solid fa-file-prescription"></i>

                <h3>
                    Unable to Load Prescription
                </h3>

                <p>
                    Please try again later.
                </p>

            </div>
        `;

    }

}