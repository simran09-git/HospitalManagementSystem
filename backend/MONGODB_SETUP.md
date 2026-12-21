# Siddhi LifeCare - MongoDB Setup

## 1. Install MongoDB
Install MongoDB Community Server and MongoDB Compass on the computer.

## 2. Start MongoDB
Make sure the MongoDB service is running on:
`mongodb://127.0.0.1:27017`

## 3. Install backend packages
Open PowerShell inside `backend`:

```powershell
npm install
```

## 4. Start the backend

```powershell
npm start
```

The backend uses database `HospitalManagement`.
MongoDB collections are created automatically when data is first used.

## Appointment slot protection
Appointments have a MongoDB unique index on:

- doctor_id
- appointment_date
- appointment_time

Therefore, two patients cannot book the same doctor at the same date and time, including simultaneous requests. The second request receives HTTP 409 with:

`Appointment is already booked for this time. Please choose another time slot.`

The existing frontend displays this server message.

## Appointment timing
Admin doctor timing is stored in `available_days` and `timing` (for example `09:00 - 13:00`). The patient appointment page generates 30-minute slots from the selected doctor's timing. Each doctor's slots are independent. The MongoDB unique index prevents duplicate bookings for the same doctor/date/time.

For the included demo data, run `node database/mongodb_seed.js` from the backend folder if you want the three demo doctors with distinct photos and timings.
