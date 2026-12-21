# Hospital Management System - MongoDB Fixed Version

This replacement keeps the existing project structure/UI and fixes the appointment/doctor issues requested.

## Fixes included

1. **Doctor selection uses the real doctor ID** instead of matching only by doctor name.
2. **Duplicate appointment protection** remains database-level using the unique `(doctor_id, appointment_date, appointment_time)` index. Different doctors can use the same date/time.
3. The exact conflict message is preserved:
   `Appointment is already booked for this time. Please choose another time slot.`
4. **Doctor-specific time slots:** patient slots are generated from the selected doctor's Admin timing. Example: `10:00 - 14:00` produces 10:00 AM, 10:30 AM, ... 01:30 PM.
5. **Doctor-specific available days:** if Admin selected available days, the patient cannot book that doctor on another day.
6. **Already booked slots are shown disabled** for that doctor/date.
7. **Different doctors have independent slots.** A booking for Doctor 3 does not block the same time for Doctor 1 or Doctor 2.
8. Existing demo doctors without photo/timing fields receive distinct local defaults, including a female image for Dr. Priya Patel.
9. Admin doctor edit no longer tries to programmatically set a browser file-input value.

## Start

### Backend

```powershell
cd backend
npm install
npm start
```

Backend: `http://localhost:5000`

### Frontend

Open the `frontend` folder with VS Code Live Server and use:

`http://127.0.0.1:5500/`

Do not open the HTML files with `file://`.

## Optional demo data reset/update

If you want the included three demo doctors with explicit photos, days and timings:

```powershell
cd backend
node database/mongodb_seed.js
```

The script upserts only the demo departments/doctors and does not delete appointments.

## Demo timings

- Dr. Simran Gupta: 09:00 - 13:00
- Dr. Priya Patel: 10:00 - 14:00
- Dr. Amit Verma: 12:00 - 16:00

These are demo values only. For doctors added by Admin, the patient's slots come from the timing entered by Admin.
