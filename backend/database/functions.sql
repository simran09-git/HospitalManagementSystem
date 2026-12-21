-- ==========================================
-- SIDDHI LIFECARE
-- STORED FUNCTIONS
-- ==========================================


-- 1. TOTAL BILL CALCULATION FUNCTION

CREATE OR REPLACE FUNCTION calculate_total_bill(

p_consultation NUMBER,
p_test NUMBER,
p_medicine NUMBER,
p_treatment NUMBER

)

RETURN NUMBER

AS

v_total NUMBER;

BEGIN

v_total :=
NVL(p_consultation,0)
+
NVL(p_test,0)
+
NVL(p_medicine,0)
+
NVL(p_treatment,0);


RETURN v_total;


END;
/

-- 2. GET DOCTOR FEE FUNCTION

CREATE OR REPLACE FUNCTION get_doctor_fee(

p_doctor_id NUMBER

)

RETURN NUMBER

AS

v_fee NUMBER;


BEGIN


SELECT fee
INTO v_fee

FROM doctors

WHERE doctor_id = p_doctor_id;


RETURN v_fee;


EXCEPTION

WHEN NO_DATA_FOUND THEN

RETURN 0;


END;
/

-- 3. COUNT PATIENT APPOINTMENTS FUNCTION

CREATE OR REPLACE FUNCTION count_patient_appointments(

p_patient_id NUMBER

)

RETURN NUMBER

AS

v_count NUMBER;


BEGIN


SELECT COUNT(*)

INTO v_count

FROM appointments

WHERE patient_id = p_patient_id;


RETURN v_count;


END;
/

