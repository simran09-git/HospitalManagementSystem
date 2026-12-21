const express = require("express");
const router = express.Router();

const { getDb, nextId, asId } = require("../db");


// ======================================
// ADD NEW PRESCRIPTION
// ======================================

router.post("/add", async (req, res) => {
    try {
        const {
            patient_id,
            doctor_id,
            diagnosis,
            medicine,
            dosage,
            duration,
            instructions
        } = req.body;

        if (!patient_id || !doctor_id) {
            return res.status(400).json({
                message: "Patient ID and Doctor ID are required"
            });
        }

        const db = await getDb();

        const prescription = {
            prescription_id: await nextId("prescriptions"),
            patient_id: asId(patient_id),
            doctor_id: asId(doctor_id),
            diagnosis,
            medicine,
            dosage,
            duration,
            instructions,
            prescription_date: new Date()
        };

        await db.collection("prescriptions").insertOne(prescription);

        res.status(201).json({
            message: "Prescription Added Successfully",
            prescription
        });

    } catch (error) {
        console.error("Prescription Add Error:", error);

        res.status(500).json({
            message: "Prescription Add Failed",
            error: error.message
        });
    }
});


// ======================================
// GET ALL PRESCRIPTIONS FOR ADMIN
// ======================================

router.get("/", async (req, res) => {
    try {
        const db = await getDb();

        const prescriptions = await db.collection("prescriptions")
            .find({})
            .sort({ prescription_date: -1 })
            .toArray();

        const patients = await db.collection("patients").find({}).toArray();

        const doctors = await db.collection("doctors").find({}).toArray();

        const result = prescriptions.map(p => {

            const patient = patients.find(
                x => String(x.patient_id) === String(p.patient_id)
            );

            const doctor = doctors.find(
                x => String(x.doctor_id) === String(p.doctor_id)
            );

            return {
                prescription_id: p.prescription_id,
                patient_id: p.patient_id,
                doctor_id: p.doctor_id,

                patient_name: patient?.name || "Unknown",
                doctor_name: doctor?.name || "Unknown",

                diagnosis: p.diagnosis || "N/A",
                medicine: p.medicine || "N/A",
                dosage: p.dosage || "N/A",
                duration: p.duration || "N/A",
                instructions: p.instructions || "N/A",

                prescription_date: p.prescription_date
            };

        });

        res.json(result);

    } catch (error) {
        console.error("Admin Prescription Fetch Error:", error);

        res.status(500).json({
            message: "Prescription Fetch Failed",
            error: error.message
        });
    }
});


// ======================================
// GET PRESCRIPTIONS BY PATIENT ID
// ======================================

router.get("/patient/:id", async (req, res) => {
    try {
        const db = await getDb();

        const rows = await db.collection("prescriptions")
            .find({
                patient_id: asId(req.params.id)
            })
            .sort({
                prescription_id: -1
            })
            .toArray();

        const result = [];

        for (const p of rows) {

            const doctor = await db.collection("doctors").findOne({
                doctor_id: p.doctor_id
            });

            result.push({
                prescription_id: p.prescription_id,
                diagnosis: p.diagnosis,
                medicine: p.medicine,
                dosage: p.dosage,
                duration: p.duration,
                instructions: p.instructions,
                doctor_name: doctor?.name || "Unknown"
            });
        }

        res.json(result);

    } catch (error) {
        console.error("Patient Prescription Fetch Error:", error);

        res.status(500).json({
            message: "Prescription Fetch Failed",
            error: error.message
        });
    }
});


module.exports = router;