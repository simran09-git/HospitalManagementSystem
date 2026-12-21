
const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const { getDb, nextId, asId } = require("../db");

// Default photo for doctors
function defaultPhoto(doctor) {
    if (doctor?.photo) return doctor.photo;

    const id = Number(doctor?.doctor_id);

    if (id === 2) return "doctor2.jpg";
    if (id === 3) return "doctor4.png";

    return "doctor1.png";
}

// Default timing for doctors
function defaultTiming(doctor) {
    if (doctor?.timing) return doctor.timing;

    const id = Number(doctor?.doctor_id);

    if (id === 2) return "10:00 - 14:00";
    if (id === 3) return "12:00 - 16:00";

    return "09:00 - 13:00";
}

// Default available days
function defaultDays(doctor) {
    if (doctor?.available_days) return doctor.available_days;

    const id = Number(doctor?.doctor_id);

    if (id === 2) return "Monday, Wednesday, Friday";
    if (id === 3) return "Tuesday, Thursday, Saturday";

    return "Monday, Tuesday, Wednesday, Thursday, Friday";
}


// ==========================================
// ADD NEW DOCTOR
// ==========================================

router.post("/add", async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            phone,
            specialization,
            department,
            fee,
            status,
            available_days,
            timing,
            photo
        } = req.body;

        if (!password || typeof password !== "string") {
            return res.status(400).json({
                message: "Doctor password is required"
            });
        }

        const db = await getDb();

        if (email && await db.collection("doctors").findOne({ email })) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const doctor_id = await nextId("doctors");

        // Hash password before storing in MongoDB
        const hashedPassword = await bcrypt.hash(password, 12);

        await db.collection("doctors").insertOne({
            doctor_id,
            name,
            email,
            user_password: hashedPassword,
            phone,
            specialization,
            department,
            fee: Number(fee) || 0,
            status,
            available_days,
            timing,
            photo: photo || (doctor_id === 2 ? "doctor2.jpg" : "doctor1.png")
        });

        res.json({
            message: "Doctor Added Successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Doctor Add Failed",
            error: error.message
        });
    }
});


// ==========================================
// GET ALL DOCTORS
// ==========================================

router.get("/", async (req, res) => {
    try {
        const db = await getDb();

        const rows = await db.collection("doctors")
            .find({})
            .sort({ doctor_id: 1 })
            .toArray();

        res.json(rows.map(r => ({
            id: r.doctor_id,
            name: r.name,
            email: r.email,
            phone: r.phone,
            specialization: r.specialization,
            department: r.department,
            fee: r.fee,
            status: r.status,
            available_days: defaultDays(r),
            timing: defaultTiming(r),
            photo: defaultPhoto(r)
        })));

    } catch (error) {
        res.status(500).json({
            message: "Doctor Fetch Failed",
            error: error.message
        });
    }
});


// ==========================================
// UPDATE DOCTOR
// ==========================================

router.put("/:id", async (req, res) => {
    try {
        const {
            name,
            email,
            phone,
            specialization,
            department,
            fee,
            status,
            available_days,
            timing,
            photo
        } = req.body;

        const db = await getDb();

        const update = {
            name,
            email,
            phone,
            specialization,
            department,
            fee: Number(fee) || 0,
            status,
            available_days,
            timing
        };

        if (photo) {
            update.photo = photo;
        }

        await db.collection("doctors").updateOne(
            { doctor_id: asId(req.params.id) },
            { $set: update }
        );

        res.json({
            message: "Doctor Updated Successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Doctor Update Failed",
            error: error.message
        });
    }
});


// ==========================================
// DELETE DOCTOR
// ==========================================

router.delete("/:id", async (req, res) => {
    try {
        const db = await getDb();

        await db.collection("doctors").deleteOne({
            doctor_id: asId(req.params.id)
        });

        res.json({
            message: "Doctor Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Doctor Delete Failed",
            error: error.message
        });
    }
});


module.exports = router;