const express = require("express");
const router = express.Router();

const { getDb, nextId, asId } = require("../db");

// ADD MEDICAL RECORD
router.post("/add", async (req, res) => {
    try {
        const {
            patient_id,
            doctor_id,
            diagnosis,
            treatment,
            notes
        } = req.body;

        const db = await getDb();

        await db.collection("medical_records").insertOne({
            record_id: await nextId("medical_records"),
            patient_id: asId(patient_id),
            doctor_id: asId(doctor_id),
            diagnosis,
            treatment,
            notes,
            record_date: new Date()
        });

        res.json({
            message: "Medical Record Added Successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Medical Record Add Failed",
            error: error.message
        });
    }
});


// GET ALL MEDICAL RECORDS
router.get("/", async (req, res) => {
    try {
        const db = await getDb();

        const records = await db.collection("medical_records")
            .find({})
            .sort({ record_date: -1 })
            .toArray();

        const patients = await db.collection("patients").find({}).toArray();
        const doctors = await db.collection("doctors").find({}).toArray();

        const result = records.map(record => {
            const patient = patients.find(p =>
                String(p.patient_id) === String(record.patient_id)
            );

            const doctor = doctors.find(d =>
                String(d.doctor_id) === String(record.doctor_id)
            );

            return {
                ...record,
                patient: patient?.name || "N/A",
                doctor: doctor?.name || "N/A"
            };
        });

        res.json(result);

    } catch (error) {
        console.error("Medical Records Fetch Error:", error);

        res.status(500).json({
            message: "Medical Records Fetch Failed",
            error: error.message
        });
    }
});

module.exports = router;