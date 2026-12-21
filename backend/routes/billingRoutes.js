const express = require("express");
const router = express.Router();
const { getDb, nextId, asId } = require("../db");

router.post("/generate", async(req,res) => {
    try {
        const { patient_id,doctor_id,consultation_fee,test_charge,medicine_charge,treatment_charge } = req.body;
        const c=Number(consultation_fee)||0, t=Number(test_charge)||0, m=Number(medicine_charge)||0, tr=Number(treatment_charge)||0;
        const db=await getDb();
        await db.collection("bills").insertOne({ bill_id:await nextId("bills"),patient_id:asId(patient_id),doctor_id:asId(doctor_id),consultation_fee:c,test_charge:t,medicine_charge:m,treatment_charge:tr,total_amount:c+t+m+tr,payment_status:"UNPAID",bill_date:new Date() });
        res.json({ message:"Bill Generated Successfully" });
    } catch(error) { res.status(500).json({ message:"Bill Generation Failed", error:error.message }); }
});

router.get("/patient/:id", async(req,res) => {
    try {
        const db=await getDb();
        const bill=await db.collection("bills").findOne({ patient_id:asId(req.params.id) }, { sort:{ bill_id:-1 } });
        if(!bill) return res.json({ bill:null });
        res.json({ bill:{ bill_id:bill.bill_id,patient_id:bill.patient_id,doctor_id:bill.doctor_id,consultation_fee:bill.consultation_fee,test_charge:bill.test_charge,medicine_charge:bill.medicine_charge,treatment_charge:bill.treatment_charge,total_amount:bill.total_amount,payment_status:bill.payment_status,bill_date:bill.bill_date } });
    } catch(error) { res.status(500).json({ message:"Bill Fetch Failed", error:error.message }); }
});

router.get("/", async(req,res) => {
    try {
        const db=await getDb(); const rows=await db.collection("bills").find({}).sort({ bill_id:-1 }).toArray(); const result=[];
        for(const b of rows){ const [p,d]=await Promise.all([db.collection("patients").findOne({patient_id:b.patient_id}),db.collection("doctors").findOne({doctor_id:b.doctor_id})]); result.push({bill_id:b.bill_id,patient_name:p?.name||"Unknown",doctor_name:d?.name||"Unknown",consultation_fee:b.consultation_fee,test_charge:b.test_charge,medicine_charge:b.medicine_charge,treatment_charge:b.treatment_charge,total_amount:b.total_amount,payment_status:b.payment_status,bill_date:b.bill_date}); }
        res.json(result);
    } catch(error) { res.status(500).json({ message:"Failed to fetch bills", error:error.message }); }
});

router.delete("/:id", async(req,res) => { try { const db=await getDb(); await db.collection("bills").deleteOne({bill_id:asId(req.params.id)}); res.json({message:"Bill Deleted Successfully"}); } catch(error){res.status(500).json({message:"Bill Delete Failed",error:error.message});} });
router.put("/payment/:id", async(req,res) => { try { const db=await getDb(); await db.collection("bills").updateOne({bill_id:asId(req.params.id)},{$set:{payment_status:"PAID"}}); res.json({message:"Payment Status Updated Successfully"}); } catch(error){res.status(500).json({message:"Payment Update Failed",error:error.message});} });

router.get("/stats", async(req,res) => {
    try { const db=await getDb(); const rows=await db.collection("bills").find({}).toArray(); res.json({ total_bills:rows.length, paid_bills:rows.filter(x=>x.payment_status==="PAID").length, unpaid_bills:rows.filter(x=>x.payment_status==="UNPAID").length, total_revenue:rows.filter(x=>x.payment_status==="PAID").reduce((s,x)=>s+(Number(x.total_amount)||0),0) }); }
    catch(error){res.status(500).json({message:"Stats Fetch Failed",error:error.message});}
});

router.get("/activity", async(req,res) => { try { const db=await getDb(); const rows=await db.collection("bills").find({},{projection:{bill_id:1,payment_status:1,bill_date:1}}).sort({bill_id:-1}).limit(5).toArray(); res.json(rows.map(x=>({bill_id:x.bill_id,status:x.payment_status,date:x.bill_date}))); } catch(error){res.status(500).json({message:"Activity Fetch Failed",error:error.message});} });
module.exports=router;
