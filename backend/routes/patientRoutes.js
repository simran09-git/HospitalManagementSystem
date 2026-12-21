
const express = require("express");
const router = express.Router();

const bcrypt = require("bcrypt");
const crypto = require("crypto");

const { getDb, nextId, asId } = require("../db");


// =====================================
// PATIENT SELF REGISTRATION
// =====================================

router.post("/register", async (req, res) => {
    try {
        const { name, email, password, phone, age } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Name, email and password are required"
            });
        }

        if (typeof password !== "string" || password.length < 8) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters"
            });
        }

        const db = await getDb();
        const patients = db.collection("patients");

        const exists = await patients.findOne({ email });

        if (exists) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const patient_id = await nextId("patients");

        // Hash password before storing
        const hashedPassword = await bcrypt.hash(password, 12);

        await patients.insertOne({
            patient_id,
            name,
            email,
            user_password: hashedPassword,
            phone,
            gender: "Not Specified",
            age: age == null ? null : Number(age),
            address: "Not Provided",
            created_date: new Date()
        });

        res.json({
            message: "Patient Registered Successfully"
        });

    } catch (err) {
        console.error("Patient Registration Error:", err);

        res.status(500).json({
            message: "Patient Registration Failed"
        });
    }
});


// =====================================
// GET ALL PATIENTS
// =====================================

router.get("/", async (req, res) => {
    try {
        const db = await getDb();

        const rows = await db.collection("patients")
            .find({})
            .sort({ patient_id: -1 })
            .toArray();

        res.json(rows.map(r => ({
            patient_id: r.patient_id,
            name: r.name,
            email: r.email,
            phone: r.phone,
            age: r.age,
            gender: r.gender
        })));

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch patients",
            error: error.message
        });
    }
});


// =====================================
// GET PATIENT BY ID
// =====================================

router.get("/:id", async (req, res) => {
    try {
        const db = await getDb();

        const row = await db.collection("patients").findOne({
            patient_id: asId(req.params.id)
        });

        if (!row) {
            return res.status(404).json({
                message: "Patient Not Found"
            });
        }

        res.json({
            patient_id: row.patient_id,
            name: row.name,
            email: row.email,
            phone: row.phone,
            gender: row.gender,
            age: row.age,
            address: row.address
        });

    } catch (error) {
        res.status(500).json({
            message: "Patient Fetch Failed",
            error: error.message
        });
    }
});


// =====================================
// UPDATE PATIENT PROFILE
// =====================================

router.put("/:id", async (req, res) => {
    try {
        const { name, phone, gender, address } = req.body;

        const db = await getDb();

        await db.collection("patients").updateOne(
            {
                patient_id: asId(req.params.id)
            },
            {
                $set: {
                    name,
                    phone,
                    gender,
                    address
                }
            }
        );

        res.json({
            message: "Profile Updated Successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Profile Update Failed",
            error: error.message
        });
    }
});


// =====================================
// DELETE PATIENT
// =====================================

router.delete("/:id", async (req, res) => {
    try {
        const db = await getDb();

        await db.collection("patients").deleteOne({
            patient_id: asId(req.params.id)
        });

        res.json({
            message: "Patient Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Delete Failed",
            error: error.message
        });
    }
});


// =====================================
// ADMIN ADD PATIENT
// =====================================

router.post("/", async (req, res) => {
    try {
        const { name, email, phone, age } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                message: "Name and email are required"
            });
        }

        const db = await getDb();
        const patients = db.collection("patients");

        const exists = await patients.findOne({ email });

        if (exists) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const patient_id = await nextId("patients");

        // Generate a unique temporary password
        const temporaryPassword = crypto.randomBytes(12).toString("base64url");

        const hashedPassword = await bcrypt.hash(
            temporaryPassword,
            12
        );

        await patients.insertOne({
            patient_id,
            name,
            email,
            user_password: hashedPassword,
            phone,
            age: age == null ? null : Number(age),
            gender: "Not Specified",
            address: "Not Provided",
            created_date: new Date()
        });

        res.json({
            message: "Patient Added Successfully",
            temporaryPassword
        });

    } catch (error) {
        console.error("Patient Add Error:", error);

        res.status(500).json({
            message: "Patient Add Failed"
        });
    }
});


module.exports = router;