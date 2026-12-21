
const express = require("express");
const router = express.Router();

const { getDb } = require("../db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// =====================================
// HELPER: VERIFY AND UPGRADE PASSWORD
// =====================================

async function verifyPasswordAndUpgrade(collection, user, password) {
    if (!user || !user.user_password) {
        return false;
    }

    const storedPassword = user.user_password;

    // Check if password is already bcrypt hashed
    if (/^\$2[aby]\$/.test(storedPassword)) {
        return await bcrypt.compare(password, storedPassword);
    }

    // Support old plain-text passwords temporarily
    const isValid = password === storedPassword;

    if (isValid) {
        // Automatically hash old password after successful login
        const hashedPassword = await bcrypt.hash(password, 12);

        await collection.updateOne(
            {
                _id: user._id,
                user_password: storedPassword
            },
            {
                $set: {
                    user_password: hashedPassword
                }
            }
        );
    }

    return isValid;
}


// =====================================
// PATIENT LOGIN
// =====================================

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const db = await getDb();

        const patients = db.collection("patients");

        const patient = await patients.findOne({
            email
        });

        const isPasswordValid = await verifyPasswordAndUpgrade(
            patients,
            patient,
            password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid Email or Password"
            });
        }

        res.json({
            message: "Login Successful",
            patient: {
                patient_id: patient.patient_id,
                name: patient.name,
                email: patient.email,
                phone: patient.phone,
                age: patient.age
            }
        });

    } catch (error) {
        console.error("Patient Login Error:", error);

        res.status(500).json({
            message: "Login Failed"
        });
    }
});


// =====================================
// DOCTOR LOGIN
// =====================================

router.post("/doctor-login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const db = await getDb();

        const doctors = db.collection("doctors");

        const doctor = await doctors.findOne({
            email
        });

        const isPasswordValid = await verifyPasswordAndUpgrade(
            doctors,
            doctor,
            password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid Email or Password"
            });
        }

        res.json({
            message: "Doctor Login Successful",
            doctor: {
                doctor_id: doctor.doctor_id,
                name: doctor.name,
                email: doctor.email,
                phone: doctor.phone,
                specialization: doctor.specialization,
                department: doctor.department,
                fee: doctor.fee,
                status: doctor.status,
                photo: doctor.photo
            }
        });

    } catch (error) {
        console.error("Doctor Login Error:", error);

        res.status(500).json({
            message: "Doctor Login Failed"
        });
    }
});


// =====================================
// ADMIN LOGIN
// =====================================

router.post("/admin-login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        if (!process.env.JWT_SECRET) {
            console.error("JWT_SECRET is missing in .env");

            return res.status(500).json({
                message: "Server configuration error"
            });
        }

        const db = await getDb();

        // Find Admin
        const admin = await db.collection("admins").findOne({
            email
        });

        if (!admin) {
            return res.status(401).json({
                message: "Invalid Email or Password"
            });
        }

        // Compare entered password with bcrypt hash
        const isPasswordValid = await bcrypt.compare(
            password,
            admin.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid Email or Password"
            });
        }

        // Generate JWT Token
        const token = jwt.sign(
            {
                id: admin._id.toString(),
                email: admin.email,
                role: "admin"
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "2h"
            }
        );

        res.json({
            message: "Admin Login Successful",
            token,
            admin: {
                name: admin.name,
                email: admin.email,
                role: admin.role
            }
        });

    } catch (error) {
        console.error("Admin Login Error:", error);

        res.status(500).json({
            message: "Admin Login Failed"
        });
    }
});


module.exports = router;