const express = require("express");
const router = express.Router();

const { getConnection } = require("../db");


// ===============================
// ADD PRESCRIPTION API
// ===============================

router.post("/add", async (req, res) => {

    let connection;

    try {

        const {
            patient_id,
            doctor_id,
            diagnosis,
            medicine,
            dosage,
            duration,
            instructions
        } = req.body;


        connection = await getConnection();


        await connection.execute(

            `
            INSERT INTO prescriptions
            (
                patient_id,
                doctor_id,
                diagnosis,
                medicine,
                dosage,
                duration,
                instructions
            )
            VALUES
            (
                :patient_id,
                :doctor_id,
                :diagnosis,
                :medicine,
                :dosage,
                :duration,
                :instructions
            )
            `,

            {
                patient_id,
                doctor_id,
                diagnosis,
                medicine,
                dosage,
                duration,
                instructions
            }

        );


        await connection.commit();


        res.json({

            message:"Prescription Added Successfully"

        });


    }
    catch(error){

        res.status(500).json({

            message:"Prescription Add Failed",
            error:error.message

        });

    }
    finally{

        if(connection){

            await connection.close();

        }

    }

});


module.exports = router;