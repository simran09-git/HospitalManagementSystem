# 🏥 Siddhi LifeCare – Hospital Management System

### Smarter Healthcare. Better Management. Digital Transformation.

<p align="center">
  <img src="frontend/assets/logo.png" alt="Siddhi LifeCare Logo" width="130">
</p>

<p align="center">
  <b>A Modern Web-Based Hospital Management Platform</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Project-Hospital%20Management-blue">
  <img src="https://img.shields.io/badge/Frontend-HTML%20%7C%20CSS%20%7C%20JavaScript-orange">
  <img src="https://img.shields.io/badge/Backend-Node.js%20%7C%20Express-green">
  <img src="https://img.shields.io/badge/Database-MongoDB-brightgreen">
  <img src="https://img.shields.io/badge/Status-Active%20Development-success">
</p>

---

## 📖 About the Project

**Siddhi LifeCare** is a web-based Hospital Management System designed to digitize and simplify hospital operations through a centralized healthcare management platform.

The system provides dedicated dashboards for three major user roles:

- **Administrator:** Manages hospital operations, patients, doctors, departments, appointments, prescriptions, billing and reports.
- **Doctor:** Manages patient information, appointments and digital prescriptions.
- **Patient:** Accesses appointments, prescriptions, medical records, reports and billing information.

The platform aims to reduce manual paperwork, improve healthcare data accessibility, streamline hospital workflows and enhance the overall experience for patients and healthcare professionals.

---

## 🎯 Project Objectives

- Digitize hospital administration and daily operations.
- Maintain centralized patient and doctor information.
- Simplify appointment booking and management.
- Enable doctors to create and manage digital prescriptions.
- Provide patients with easy access to their healthcare information.
- Improve coordination between administrators, doctors and patients.
- Reduce manual documentation and administrative workload.
- Build a scalable foundation for advanced digital healthcare solutions.

---

## ✨ Key Features

### 👨‍💼 1. Admin Dashboard

A centralized dashboard for managing hospital operations.

**Features:**
- Admin Login and Dashboard.
- Patient Management.
- Doctor Management.
- Department Management.
- Appointment Management.
- Prescription Management.
- Billing Management.
- Medical Records Management.
- Reports and Hospital Overview.

### 👨‍⚕️ 2. Doctor Dashboard

A dedicated portal for doctors to manage their clinical activities.

**Features:**
- Doctor Login and Dashboard.
- View Patient Information.
- Manage Appointments.
- Create Digital Prescriptions.
- View Prescription History.
- Add Patient Diagnosis and Symptoms.
- Manage Medicine Details.
- Specify Dosage, Frequency and Duration.
- Add Doctor Instructions and Follow-up Advice.

### 🧑‍🦰 3. Patient Dashboard

A patient-friendly portal for accessing healthcare services.

**Features:**
- Patient Login and Dashboard.
- Book Doctor Appointments.
- View Appointment Information.
- Access Digital Prescriptions.
- View Medical Records.
- Access Medical Reports.
- Check Billing Information.
- Manage Patient Profile.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Frontend Structure |
| CSS3 | Styling and User Interface |
| JavaScript | Frontend Logic and Interactivity |
| Node.js | Backend Runtime Environment |
| Express.js | REST API Development |
| MongoDB | NoSQL Database |
| MongoDB Node.js Driver | Database Connectivity |
| Git | Version Control |
| GitHub | Source Code Management |
| Visual Studio Code | Development Environment |

---

## 🏗️ System Architecture

Siddhi LifeCare follows a client-server architecture.

```text
                  SIDDHI LIFECARE
                HOSPITAL MANAGEMENT
                         |
          --------------------------------
          |              |               |
        ADMIN          DOCTOR          PATIENT
          |              |               |
          --------------------------------
                         |
                  FRONTEND LAYER
               HTML | CSS | JavaScript
                         |
                    REST APIs
                         |
                  BACKEND LAYER
                  Node.js + Express
                         |
                  DATABASE LAYER
                      MongoDB
                         |
              Centralized Hospital Data
```

### Application Workflow

1. Users access the system through their respective dashboards.
2. The frontend sends HTTP requests to the backend.
3. Express.js processes API requests and application logic.
4. MongoDB stores and retrieves hospital information.
5. The backend returns responses to the frontend.
6. Updated information is displayed on the respective dashboards.

---

## 🗄️ Database Structure

MongoDB is used as the primary database.

The system contains collections for managing:

| Collection | Description |
|---|---|
| Patients | Patient information |
| Doctors | Doctor information |
| Departments | Hospital departments |
| Appointments | Appointment details |
| Prescriptions | Digital prescription records |
| Bills | Billing information |
| Medical Records | Patient medical records |
| Reports | Hospital reports |
| Counters | Unique ID generation |

Unique database indexes are used for important record identifiers to support data consistency and prevent duplicate IDs.

---

## 📂 Project Structure

```text
HospitalManagementSystem/
│
├── backend/
│   ├── routes/
│   │   ├── appointmentRoutes.js
│   │   ├── prescriptionRoutes.js
│   │   ├── doctorRoutes.js
│   │   ├── patientRoutes.js
│   │   ├── billingRoutes.js
│   │   └── ...
│   │
│   ├── db.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── admin/
│   ├── doctor/
│   ├── patient/
│   ├── css/
│   ├── js/
│   └── assets/
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation and Setup

Follow the steps below to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js
- MongoDB Community Server
- MongoDB Compass (Optional)
- Visual Studio Code
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/simran09-git/HospitalManagementSystem.git
```

### Step 2: Navigate to the Project Directory

```bash
cd HospitalManagementSystem
```

### Step 3: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file inside the backend directory.

Add the following configuration:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017
MONGO_DB_NAME=HospitalManagement
```

**Security Note:** Never upload your actual `.env` file, database credentials or sensitive configuration details to GitHub.

### Step 5: Start the Backend Server

```bash
npm start
```

Expected terminal output:

```text
Server running on port 5000
MongoDB Connected: HospitalManagement
```

### Step 6: Run the Frontend

1. Open the project in Visual Studio Code.
2. Install the Live Server extension if it is not already installed.
3. Open the frontend login page.
4. Right-click and select **Open with Live Server**.

The application will open in your browser using the local development URL provided by Live Server.

---

## 🔌 REST API Documentation

The backend provides REST API endpoints for communication between the frontend and MongoDB.

### Patient APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/patients` | Retrieve patient records |

### Doctor APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/doctors` | Retrieve doctor records |

### Prescription APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/prescriptions` | Retrieve all prescriptions |
| POST | `/api/prescriptions/add` | Create a new prescription |
| GET | `/api/prescriptions/patient/:id` | Retrieve prescriptions for a patient |

Other hospital modules also use backend API routes for their respective operations.

---

## 🔐 Security and Data Management

The project incorporates database and application-level data management practices.

- Role-based access checks in application interfaces.
- Environment variables for database configuration.
- Unique database indexes for important identifiers.
- Backend validation for required prescription information.
- Centralized database operations.
- Synchronized counters for unique ID generation.
- Structured REST API communication.

**Future production security improvements:**

- JWT-based authentication.
- Password hashing using bcrypt.
- Fine-grained backend authorization.
- API rate limiting.
- Secure session management.
- Audit logs for sensitive activities.
- Encrypted communication using HTTPS.

---

# 🚀 Future Scope and Advanced Features

Siddhi LifeCare is designed with the potential to evolve into a more intelligent, connected and scalable healthcare platform.

The following enhancements are proposed for future development.

### 🤖 1. AI-Powered Healthcare Assistant
### 📹 2. Online Consultation and Telemedicine
### 🩺 3. Advanced Electronic Health Records (EHR)
### 💊 4. Smart Pharmacy and Inventory Management
### 💳 5. Online Payment Gateway
### 🔔 6. Real-Time Notification System
### 📊 7. Advanced Analytics and Reporting
### 🚑 8. Smart Emergency Management
### 🔒 9. Advanced Security and Access Control
### ☁️ 10. Cloud Deployment and Scalability
---

## 🔮 Future Vision

The long-term vision of Siddhi LifeCare is to create a unified digital healthcare ecosystem where patients, doctors, administrators, laboratories and pharmacies can interact through a secure and intelligent platform.

By integrating technologies such as Artificial Intelligence, Cloud Computing, Real-Time Communication and Data Analytics, Siddhi LifeCare aims to make healthcare management more accessible, efficient and technology-driven.

---

## 👩‍💻 Developer

**Developed by: Simran Gupta**

B.Sc. Information Technology

**GitHub Profile:**  
https://github.com/simran09-git

**Project Repository:**  
https://github.com/simran09-git/HospitalManagementSystem

---

## 📌 Project Status

**Status:** Active Development

The core hospital management modules are implemented, with ongoing improvements and additional advanced healthcare features planned for future releases.

---

## ⭐ Support the Project

If you find Siddhi LifeCare interesting, consider giving this repository a ⭐ on GitHub.

Your feedback, suggestions and contributions are appreciated!

---

<p align="center">
  <b>Siddhi LifeCare</b>
  <br>
  Smarter Healthcare. Better Management.
  <br><br>
  Made with ❤️ by Simran Gupta
</p>
