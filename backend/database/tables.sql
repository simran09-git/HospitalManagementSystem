CREATE TABLE patients(
patient_id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
name VARCHAR2(100),
email VARCHAR2(100) UNIQUE,
user_password VARCHAR2(100),
phone VARCHAR2(15),
gender VARCHAR2(20),
age NUMBER,
address VARCHAR2(200),
created_date DATE DEFAULT SYSDATE
);
/

CREATE TABLE doctors(
doctor_id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
name VARCHAR2(100),
email VARCHAR2(100) UNIQUE,
user_password VARCHAR2(100),
phone VARCHAR2(15),
specialization VARCHAR2(100),
department VARCHAR2(100),
fee NUMBER,
status VARCHAR2(20)
);
/

CREATE TABLE departments(
department_id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
department_name VARCHAR2(100),
description VARCHAR2(200)
);
/

CREATE TABLE appointments(
appointment_id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
patient_id NUMBER,
doctor_id NUMBER,
appointment_date DATE,
appointment_time VARCHAR2(20),
status VARCHAR2(30)
);
/

CREATE TABLE prescriptions(
prescription_id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
patient_id NUMBER,
doctor_id NUMBER,
diagnosis VARCHAR2(200),
medicine VARCHAR2(200),
dosage VARCHAR2(100),
duration VARCHAR2(50),
instructions VARCHAR2(500),
prescription_date DATE DEFAULT SYSDATE
);
/

CREATE TABLE bills(
bill_id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
patient_id NUMBER,
doctor_id NUMBER,
consultation_fee NUMBER,
test_charge NUMBER,
medicine_charge NUMBER,
treatment_charge NUMBER,
total_amount NUMBER,
payment_status VARCHAR2(30),
bill_date DATE DEFAULT SYSDATE
);
/

CREATE TABLE medical_records(
record_id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
patient_id NUMBER,
doctor_id NUMBER,
diagnosis VARCHAR2(200),
treatment VARCHAR2(500),
notes VARCHAR2(500),
record_date DATE DEFAULT SYSDATE
);
/

CREATE TABLE reports(
report_id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
patient_id NUMBER,
doctor_id NUMBER,
report_type VARCHAR2(100),
report_file VARCHAR2(200),
report_date DATE DEFAULT SYSDATE
);
/

CREATE TABLE admins(
admin_id NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
username VARCHAR2(100),
user_password VARCHAR2(100)
);
/
