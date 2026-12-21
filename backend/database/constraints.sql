-- ==========================================
-- SIDDHI LIFECARE
-- FOREIGN KEY CONSTRAINTS
-- ==========================================


-- APPOINTMENTS

ALTER TABLE appointments
ADD CONSTRAINT fk_app_patient
FOREIGN KEY(patient_id)
REFERENCES patients(patient_id);
/


ALTER TABLE appointments
ADD CONSTRAINT fk_app_doctor
FOREIGN KEY(doctor_id)
REFERENCES doctors(doctor_id);
/




-- PRESCRIPTIONS

ALTER TABLE prescriptions
ADD CONSTRAINT fk_pres_patient
FOREIGN KEY(patient_id)
REFERENCES patients(patient_id);
/


ALTER TABLE prescriptions
ADD CONSTRAINT fk_pres_doctor
FOREIGN KEY(doctor_id)
REFERENCES doctors(doctor_id);
/




-- BILLS

ALTER TABLE bills
ADD CONSTRAINT fk_bill_patient
FOREIGN KEY(patient_id)
REFERENCES patients(patient_id);
/


ALTER TABLE bills
ADD CONSTRAINT fk_bill_doctor
FOREIGN KEY(doctor_id)
REFERENCES doctors(doctor_id);
/




-- MEDICAL RECORDS

ALTER TABLE medical_records
ADD CONSTRAINT fk_record_patient
FOREIGN KEY(patient_id)
REFERENCES patients(patient_id);
/


ALTER TABLE medical_records
ADD CONSTRAINT fk_record_doctor
FOREIGN KEY(doctor_id)
REFERENCES doctors(doctor_id);
/




-- REPORTS

ALTER TABLE reports
ADD CONSTRAINT fk_report_patient
FOREIGN KEY(patient_id)
REFERENCES patients(patient_id);
/


ALTER TABLE reports
ADD CONSTRAINT fk_report_doctor
FOREIGN KEY(doctor_id)
REFERENCES doctors(doctor_id);
/


COMMIT;
/