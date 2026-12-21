
const express = require("express");
const cors = require("cors");
const { getDb, DB_NAME } = require("./db");
require("dotenv").config();

const app = express();

app.use("/uploads", express.static("uploads"));

app.use(cors({
    origin: [
        "http://127.0.0.1:5500",
        "http://127.0.0.1:5501",
        "http://localhost:5500",
        "http://localhost:5501"
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

app.get("/", async (req, res) => {
    try {
        await getDb();

        res.json({
            message: "Siddhi LifeCare Backend Running",
            database: "MongoDB Connected",
            db_name: DB_NAME
        });

    } catch (error) {
        res.status(500).json({
            message: "Database Connection Failed",
            error: error.message
        });
    }
});

app.use("/api/patients", require("./routes/patientRoutes"));
app.use("/api/doctors", require("./routes/doctorRoutes"));
app.use("/api/appointments", require("./routes/appointmentRoutes"));
app.use("/api/billing", require("./routes/billingRoutes"));
app.use("/api/prescriptions", require("./routes/prescriptionRoutes"));
app.use("/api/medical-records", require("./routes/medicalRecordRoutes"));
app.use("/api/reports", require("./routes/reportRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/departments", require("./routes/departmentRoutes"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
    console.log("Server running on port " + PORT);

    try {
        await getDb();
        console.log("MongoDB Connected: " + DB_NAME);
    } catch (error) {
        console.error("MongoDB startup connection failed:", error.message);
    }
});