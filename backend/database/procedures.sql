-- ==========================================
-- SIDDHI LIFECARE
-- STORED PROCEDURES
-- ==========================================


-- 1. PATIENT REGISTRATION PROCEDURE

CREATE OR REPLACE PROCEDURE register_patient(

p_name IN VARCHAR2,
p_email IN VARCHAR2,
p_password IN VARCHAR2,
p_phone IN VARCHAR2,
p_gender IN VARCHAR2,
p_age IN NUMBER,
p_address IN VARCHAR2

)

AS

BEGIN

INSERT INTO patients
(
name,
email,
user_password,
phone,
gender,
age,
address
)

VALUES
(
p_name,
p_email,
p_password,
p_phone,
p_gender,
p_age,
p_address
);


COMMIT;


END;
/

CREATE OR REPLACE PROCEDURE add_doctor(

p_name IN VARCHAR2,
p_email IN VARCHAR2,
p_password IN VARCHAR2,
p_phone IN VARCHAR2,
p_specialization IN VARCHAR2,
p_department IN VARCHAR2,
p_fee IN NUMBER,
p_status IN VARCHAR2

)

AS

BEGIN


INSERT INTO doctors
(
name,
email,
user_password,
phone,
specialization,
department,
fee,
status
)

VALUES
(
p_name,
p_email,
p_password,
p_phone,
p_specialization,
p_department,
p_fee,
p_status
);


COMMIT;


END;
/

CREATE OR REPLACE PROCEDURE book_appointment(

p_patient_id IN NUMBER,
p_doctor_id IN NUMBER,
p_date IN DATE,
p_time IN VARCHAR2

)

AS

BEGIN


INSERT INTO appointments
(
patient_id,
doctor_id,
appointment_date,
appointment_time,
status
)

VALUES
(
p_patient_id,
p_doctor_id,
p_date,
p_time,
'PENDING'
);


COMMIT;


END;
/


CREATE OR REPLACE PROCEDURE generate_bill(

p_patient_id IN NUMBER,
p_doctor_id IN NUMBER,
p_consultation IN NUMBER,
p_test IN NUMBER,
p_medicine IN NUMBER,
p_treatment IN NUMBER

)

AS

v_total NUMBER;


BEGIN


v_total :=
p_consultation+
p_test+
p_medicine+
p_treatment;


INSERT INTO bills
(
patient_id,
doctor_id,
consultation_fee,
test_charge,
medicine_charge,
treatment_charge,
total_amount,
payment_status
)

VALUES
(
p_patient_id,
p_doctor_id,
p_consultation,
p_test,
p_medicine,
p_treatment,
v_total,
'UNPAID'
);


COMMIT;


END;
/

