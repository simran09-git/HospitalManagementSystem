-- ==========================================
-- SIDDHI LIFECARE
-- FINAL TRIGGERS
-- ==========================================
-- 1. APPOINTMENT AUDIT TRIGGER

CREATE OR REPLACE TRIGGER trg_appointment_audit

AFTER INSERT OR UPDATE OR DELETE

ON appointments

FOR EACH ROW

BEGIN


IF INSERTING THEN

INSERT INTO appointment_audit
(
appointment_id,
action_type
)
VALUES
(
:new.appointment_id,
'INSERT'
);


ELSIF UPDATING THEN

INSERT INTO appointment_audit
(
appointment_id,
action_type
)
VALUES
(
:new.appointment_id,
'UPDATE'
);


ELSIF DELETING THEN

INSERT INTO appointment_audit
(
appointment_id,
action_type
)
VALUES
(
:old.appointment_id,
'DELETE'
);


END IF;


END;
/




-- 3. AUTO BILL TOTAL TRIGGER

CREATE OR REPLACE TRIGGER trg_bill_total

BEFORE INSERT OR UPDATE

ON bills

FOR EACH ROW

BEGIN


:new.total_amount :=

NVL(:new.consultation_fee,0)
+
NVL(:new.test_charge,0)
+
NVL(:new.medicine_charge,0)
+
NVL(:new.treatment_charge,0);


END;
/




-- 4. APPOINTMENT DEFAULT STATUS TRIGGER

CREATE OR REPLACE TRIGGER trg_appointment_status

BEFORE INSERT

ON appointments

FOR EACH ROW

BEGIN


IF :new.status IS NULL THEN

:new.status := 'PENDING';

END IF;


END;
/


COMMIT;
/