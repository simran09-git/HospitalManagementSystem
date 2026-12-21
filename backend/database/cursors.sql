-- ==========================================
-- SIDDHI LIFECARE
-- CURSORS WITH EXCEPTION HANDLING
-- ==========================================


-- 1. DEPARTMENT WISE PATIENT REPORT CURSOR

CREATE OR REPLACE PROCEDURE department_patient_report

AS

CURSOR patient_cursor IS

SELECT 
p.patient_id,
p.name,
p.gender,
p.age

FROM patients p;


BEGIN


FOR patient_record IN patient_cursor

LOOP


DBMS_OUTPUT.PUT_LINE(
'Patient ID: '
|| patient_record.patient_id
||
' Name: '
||
patient_record.name
);


END LOOP;



EXCEPTION

WHEN NO_DATA_FOUND THEN

DBMS_OUTPUT.PUT_LINE('No Patient Records Found');


WHEN OTHERS THEN

DBMS_OUTPUT.PUT_LINE(SQLERRM);


END;
/

CREATE OR REPLACE PROCEDURE doctor_appointment_report

AS


CURSOR appointment_cursor IS

SELECT

a.appointment_id,
d.name AS doctor_name,
a.appointment_date,
a.status


FROM appointments a

JOIN doctors d

ON a.doctor_id=d.doctor_id;



BEGIN


FOR appointment_record IN appointment_cursor

LOOP


DBMS_OUTPUT.PUT_LINE(

'Appointment ID: '
||
appointment_record.appointment_id
||
' Doctor: '
||
appointment_record.doctor_name

);


END LOOP;



EXCEPTION

WHEN OTHERS THEN

DBMS_OUTPUT.PUT_LINE(SQLERRM);



END;
/

CREATE OR REPLACE PROCEDURE payment_transaction

(
p_bill_id NUMBER

)

AS


BEGIN


SAVEPOINT before_payment;



UPDATE bills

SET payment_status='PAID'

WHERE bill_id=p_bill_id;



COMMIT;



EXCEPTION


WHEN OTHERS THEN


ROLLBACK TO before_payment;


DBMS_OUTPUT.PUT_LINE(
'Transaction Failed'
);



END;
/

