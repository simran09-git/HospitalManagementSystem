// ======================================
// SIDDHI LIFECARE - ADMIN DASHBOARD
// DYNAMIC DATA FROM MONGODB APIs
// ======================================

const API_BASE = "http://localhost:5000/api";

// Fetch API data
async function fetchAPI(endpoint) {
    const response = await fetch(`${API_BASE}${endpoint}`);

    if (!response.ok) {
        throw new Error(`API Error: ${endpoint} (${response.status})`);
    }

    return await response.json();
}

// Extract array from API response
function extractArray(data, keys = []) {
    if (Array.isArray(data)) return data;

    for (const key of keys) {
        if (Array.isArray(data?.[key])) {
            return data[key];
        }
    }

    return [];
}

// Update dashboard number
function updateCount(id, count) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = count;
    }
}

// ======================================
// LOAD PATIENT COUNT
// ======================================

async function loadPatientCount() {
    try {
        const data = await fetchAPI("/patients");

        const patients = extractArray(data, ["patients", "data"]);

        updateCount("totalPatients", patients.length);

    } catch (error) {
        console.error("Patient Count Error:", error);
    }
}

// ======================================
// LOAD DOCTOR COUNT
// ======================================

async function loadDoctorCount() {
    try {
        const data = await fetchAPI("/doctors");

        const doctors = extractArray(data, ["doctors", "data"]);

        updateCount("totalDoctors", doctors.length);

    } catch (error) {
        console.error("Doctor Count Error:", error);
    }
}

// ======================================
// LOAD APPOINTMENT COUNT
// ======================================

async function loadAppointmentCount() {
    try {
        const data = await fetchAPI("/appointments");

        const appointments = extractArray(data, ["appointments", "data"]);

        updateCount("totalAppointments", appointments.length);

    } catch (error) {
        console.error("Appointment Count Error:", error);
    }
}

// ======================================
// LOAD BILLING STATISTICS
// ======================================

async function loadBillingStats() {
    try {
        const data = await fetchAPI("/billing/stats");

        updateCount("totalBills", data.total_bills ?? 0);
        updateCount("paidBills", data.paid_bills ?? 0);
        updateCount("unpaidBills", data.unpaid_bills ?? 0);

        const revenue = document.getElementById("totalRevenue");

        if (revenue) {
            revenue.textContent = "₹" + (data.total_revenue ?? 0);
        }

    } catch (error) {
        console.error("Billing Stats Error:", error);
    }
}

// ======================================
// LOAD RECENT ACTIVITIES
// ======================================

async function loadActivities() {
    const table = document.getElementById("activityTable");

    if (!table) return;

    try {
        const activities = await fetchAPI("/billing/activity");

        table.innerHTML = "";

        if (!Array.isArray(activities) || activities.length === 0) {
            table.innerHTML = `
                <tr>
                    <td colspan="3">No Recent Activity</td>
                </tr>
            `;
            return;
        }

        activities.forEach(activity => {
            table.innerHTML += `
                <tr>
                    <td>New Bill Generated (#${activity.bill_id})</td>
                    <td>${activity.status ?? "Completed"}</td>
                    <td>${activity.date
                        ? new Date(activity.date).toLocaleDateString()
                        : "N/A"}</td>
                </tr>
            `;
        });

    } catch (error) {
        console.error("Activity Error:", error);

        table.innerHTML = `
            <tr>
                <td colspan="3">Unable to load activities</td>
            </tr>
        `;
    }
}

// ======================================
// INITIALIZE DASHBOARD
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    loadPatientCount();
    loadDoctorCount();
    loadAppointmentCount();
    loadBillingStats();
    loadActivities();

});