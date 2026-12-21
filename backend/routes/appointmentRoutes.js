const express = require("express");
const router = express.Router();
const { getDb, nextId, asId } = require("../db");

function cleanDate(value) {
    if (!value) return value;
    if (value instanceof Date) return value.toISOString().slice(0,10);
    const s = String(value);
    return s.length >= 10 ? s.slice(0,10) : s;
}

function bookingConflict(res) {
    return res.status(409).json({
        message: "Appointment is already booked for this time. Please choose another time slot.",
        code: "APPOINTMENT_SLOT_BOOKED"
    });
}

// PATIENT BOOK APPOINTMENT
router.post("/book", async (req,res) => {
    try {
        const { patient_id,doctor_id,appointment_date,appointment_time,reason } = req.body;
        const db = await getDb();
        const date = cleanDate(appointment_date);
        const time = String(appointment_time || "").trim();

        if (!patient_id || !doctor_id || !date || !time) return res.status(400).json({ message:"Patient, doctor, date and time are required" });

        const appointment = {
            appointment_id: await nextId("appointments"),
            patient_id: asId(patient_id),
            doctor_id: asId(doctor_id),
            appointment_date: date,
            appointment_time: time,
            status: "PENDING",
            reason: reason || ""
        };

        try {
            await db.collection("appointments").insertOne(appointment);
        } catch (error) {
            if (error && error.code === 11000) return bookingConflict(res);
            throw error;
        }

        res.json({ message:"Appointment Booked Successfully" });
    } catch(error) {
        res.status(500).json({ message:"Appointment Booking Failed", error:error.message });
    }
});

// CHECK BOOKED TIME SLOTS FOR A DOCTOR ON A DATE
router.get("/availability/:doctorId/:date", async(req,res) => {
    try {
        const db = await getDb();
        const doctorId = asId(req.params.doctorId);
        const date = cleanDate(req.params.date);
        const doctor = await db.collection("doctors").findOne({ doctor_id:doctorId });
        if (!doctor) return res.status(404).json({ message:"Doctor Not Found" });

        const rows = await db.collection("appointments")
            .find({ doctor_id:doctorId, appointment_date:date, status:{ $ne:"CANCELLED" } }, { projection:{ _id:0, appointment_time:1 } })
            .toArray();

        const defaultTiming = doctor.timing || (doctorId === 2 ? "10:00 - 14:00" : doctorId === 3 ? "12:00 - 16:00" : "09:00 - 13:00");
        const defaultDays = doctor.available_days || (doctorId === 2 ? "Monday, Wednesday, Friday" : doctorId === 3 ? "Tuesday, Thursday, Saturday" : "Monday, Tuesday, Wednesday, Thursday, Friday");

        res.json({
            doctor_id:doctorId,
            date,
            booked_slots:rows.map(r => String(r.appointment_time || "").trim()).filter(Boolean),
            available_days:defaultDays,
            timing:defaultTiming
        });
    } catch(error) {
        res.status(500).json({ message:"Availability Check Failed", error:error.message });
    }
});

// PATIENT APPOINTMENTS
router.get("/patient/:id", async(req,res) => {
    try {
        const db = await getDb();
        const rows = await db.collection("appointments").find({ patient_id:asId(req.params.id) }).sort({ appointment_id:-1 }).toArray();
        const doctors = db.collection("doctors");
        const result = [];
        for (const a of rows) {
            const d = await doctors.findOne({ doctor_id:a.doctor_id });
            result.push({
                appointment_id:a.appointment_id,
                doctor_name:d?.name || "Doctor Not Assigned",
                department:d?.department || "General",
                specialization:d?.specialization || "General",
                photo:d?.photo || "doctor1.png",
                appointment_date:a.appointment_date,
                appointment_time:a.appointment_time,
                status:a.status,
                reason:a.reason || ""
            });
        }
        res.json(result);
    } catch(error) {
        res.status(500).json({ message:"Appointment Fetch Failed", error:error.message });
    }
});

// DOCTOR APPOINTMENTS
router.get("/doctor/:id", async(req,res) => {
    try {
        const db = await getDb();
        const rows = await db.collection("appointments").find({ doctor_id:asId(req.params.id) }).sort({ appointment_id:-1 }).toArray();
        const result = [];
        for (const a of rows) {
            const p = await db.collection("patients").findOne({ patient_id:a.patient_id });
            result.push({ appointment_id:a.appointment_id, patient:p?.name || "Patient", date:a.appointment_date, time:a.appointment_time, status:a.status, patient_id:a.patient_id });
        }
        res.json(result);
    } catch(err) {
        res.status(500).json(err);
    }
});

router.put("/complete", async(req,res) => {
    try {
        const db = await getDb();
        const r = await db.collection("appointments").updateOne({ appointment_id:asId(req.body.appointment_id) }, { $set:{ status:"COMPLETED" } });
        res.json({ message:"Appointment Completed Successfully", rows:r.modifiedCount });
    } catch(error) {
        res.status(500).json({ message:"Complete Failed", error:error.message });
    }
});

router.put("/confirm", async(req,res) => {
    try {
        const db = await getDb();
        await db.collection("appointments").updateOne({ appointment_id:asId(req.body.appointment_id) }, { $set:{ status:"CONFIRMED" } });
        res.json({ message:"Appointment Confirmed" });
    } catch(error) {
        res.status(500).json({ message:"Confirm Failed", error:error.message });
    }
});

router.put("/cancel", async(req,res) => {
    try {
        const db = await getDb();
        await db.collection("appointments").updateOne({ appointment_id:asId(req.body.appointment_id) }, { $set:{ status:"CANCELLED" } });
        res.json({ message:"Appointment Cancelled" });
    } catch(error) {
        res.status(500).json({ message:"Cancel Failed", error:error.message });
    }
});

// ADMIN - ALL APPOINTMENTS
router.get("/admin/appointments", async(req,res) => {
    try {
        const db = await getDb();
        const rows = await db.collection("appointments").find({}).sort({ appointment_id:-1 }).toArray();
        const result = [];
        for (const a of rows) {
            const [p,d] = await Promise.all([
                db.collection("patients").findOne({ patient_id:a.patient_id }),
                db.collection("doctors").findOne({ doctor_id:a.doctor_id })
            ]);
            result.push({ appointment_id:a.appointment_id, patient_name:p?.name || "Unknown", doctor_name:d?.name || "Not Assigned", appointment_date:a.appointment_date, appointment_time:a.appointment_time, status:a.status });
        }
        res.json(result);
    } catch(err) {
        res.status(500).json({ message:"Failed to fetch appointments", error:err.message });
    }
});

// ADMIN CREATE APPOINTMENT
router.post("/admin", async(req,res) => {
    try {
        const { patient_name,doctor_name,appointment_date,appointment_time,status } = req.body;
        const db = await getDb();
        const [patient,doctor] = await Promise.all([
            db.collection("patients").findOne({ name:patient_name }),
            db.collection("doctors").findOne({ name:doctor_name })
        ]);
        if (!patient) return res.status(404).json({ message:"Patient Not Found" });
        if (!doctor) return res.status(404).json({ message:"Doctor Not Found" });

        const doc = { appointment_id:await nextId("appointments"),patient_id:patient.patient_id,doctor_id:doctor.doctor_id,appointment_date:cleanDate(appointment_date),appointment_time:String(appointment_time),status:status || "PENDING",reason:req.body.reason || "" };
        try { await db.collection("appointments").insertOne(doc); }
        catch(error) { if (error.code === 11000) return bookingConflict(res); throw error; }
        res.json({ message:"Appointment Created Successfully" });
    } catch(error) {
        res.status(500).json({ message:"Create Failed", error:error.message });
    }
});

router.put("/admin/:id", async(req,res) => {
    try {
        const db = await getDb();
        await db.collection("appointments").updateOne({ appointment_id:asId(req.params.id) }, { $set:{ status:req.body.status } });
        res.json({ message:"Appointment Updated" });
    } catch(error) {
        res.status(500).json({ message:"Update Failed", error:error.message });
    }
});

router.delete("/admin/:id", async(req,res) => {
    try {
        const db = await getDb();
        await db.collection("appointments").deleteOne({ appointment_id:asId(req.params.id) });
        res.json({ message:"Appointment Deleted Successfully" });
    } catch(error) {
        res.status(500).json({ message:"Delete Failed", error:error.message });
    }
});

module.exports = router;
