const express = require("express");
const router = express.Router();

const { getConnection } = require("../db");



// ===============================
// HOSPITAL REPORT SUMMARY API
// ===============================

router.get("/summary", async(req,res)=>{


let connection;


try{


connection = await getConnection();



let result = await connection.execute(

`

SELECT

(SELECT COUNT(*) FROM patients) AS total_patients,


(SELECT COUNT(*) FROM doctors) AS total_doctors,


(SELECT COUNT(*) FROM appointments) AS total_appointments,


(SELECT COUNT(*) FROM bills) AS total_bills,


(SELECT NVL(SUM(total_amount),0)
FROM bills
WHERE payment_status='PAID'
) AS revenue


FROM dual

`

);



let report = {


total_patients: result.rows[0][0],

total_doctors: result.rows[0][1],

total_appointments: result.rows[0][2],

total_bills: result.rows[0][3],

revenue: result.rows[0][4]


};



res.json(report);



}


catch(error){


res.status(500).json({

message:"Report Fetch Failed",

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