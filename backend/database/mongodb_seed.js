// Run with: node database/mongodb_seed.js
// This only upserts demo doctors/departments; it does not delete appointments.

const { MongoClient } = require("mongodb");
require("dotenv").config({
    path: require("path").join(__dirname, "..", ".env")
});

(async () => {
    const client = new MongoClient(
        process.env.MONGO_URI || "mongodb://127.0.0.1:27017"
    );

    await client.connect();

    const db = client.db(
        process.env.MONGO_DB_NAME || "HospitalManagement"
    );

    await db.collection("departments").bulkWrite([
        {
            updateOne: {
                filter: { department_id: 1 },
                update: {
                    $set: {
                        department_name: "Cardiology",
                        description: "Heart and cardiovascular care"
                    }
                },
                upsert: true
            }
        },
        {
            updateOne: {
                filter: { department_id: 2 },
                update: {
                    $set: {
                        department_name: "Neurology",
                        description: "Brain and nervous system care"
                    }
                },
                upsert: true
            }
        },
        {
            updateOne: {
                filter: { department_id: 3 },
                update: {
                    $set: {
                        department_name: "Orthopedic",
                        description: "Bone and joint care"
                    }
                },
                upsert: true
            }
        }
    ]);

    const doctors = [
        {
            doctor_id: 1,
            name: "Dr. Simran Gupta",
            email: "simran@hospital.com",
            phone: "9876543210",
            specialization: "Cardiologist",
            department: "Cardiology",
            fee: 1000,
            status: "ACTIVE",
            available_days: "Monday, Tuesday, Wednesday, Thursday, Friday",
            timing: "09:00 - 13:00",
            photo: "doctor1.png"
        },
        {
            doctor_id: 2,
            name: "Dr. Priya Patel",
            email: "priya@hospital.com",
            phone: "9876543211",
            specialization: "Neurologist",
            department: "Neurology",
            fee: 1200,
            status: "ACTIVE",
            available_days: "Monday, Wednesday, Friday",
            timing: "10:00 - 14:00",
            photo: "doctor2.jpg"
        },
        {
            doctor_id: 3,
            name: "Dr. Amit Verma",
            email: "amit@hospital.com",
            phone: "9876543212",
            specialization: "Orthopedic Specialist",
            department: "Orthopedic",
            fee: 900,
            status: "ACTIVE",
            available_days: "Tuesday, Thursday, Saturday",
            timing: "12:00 - 16:00",
            photo: "doctor4.png"
        }
    ];

    for (const doctor of doctors) {
        await db.collection("doctors").updateOne(
            { doctor_id: doctor.doctor_id },
            { $set: doctor },
            { upsert: true }
        );
    }

    console.log("MongoDB demo doctors/departments are ready.");

    await client.close();

})().catch(error => {
    console.error(error);
    process.exit(1);
});