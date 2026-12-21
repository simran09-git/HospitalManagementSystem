const multer=require("multer");
const path=require("path");
const express=require("express");
const router=express.Router();
const {getDb,nextId,asId}=require("../db");

const storage=multer.diskStorage({destination:(req,file,cb)=>cb(null,"uploads/"),filename:(req,file,cb)=>cb(null,Date.now()+path.extname(file.originalname))});
const upload=multer({storage});

router.post("/add",upload.single("report_file"),async(req,res)=>{try{const {patient_id,doctor_id,report_type}=req.body; if(!req.file)return res.status(400).json({message:"Report file is required"}); const db=await getDb(); await db.collection("reports").insertOne({report_id:await nextId("reports"),patient_id:asId(patient_id),doctor_id:asId(doctor_id),report_type,report_file:req.file.filename,report_date:new Date()}); res.json({message:"Report Added Successfully"});}catch(error){res.status(500).json({message:"Report Add Failed",error:error.message});}});

router.get("/summary",async(req,res)=>{try{const db=await getDb(); const [patients,doctors,appointments,bills]=await Promise.all([db.collection("patients").countDocuments(),db.collection("doctors").countDocuments(),db.collection("appointments").countDocuments(),db.collection("bills").find({}).toArray()]); res.json({total_patients:patients,total_doctors:doctors,total_appointments:appointments,total_bills:bills.length,revenue:bills.filter(b=>b.payment_status==="PAID").reduce((s,b)=>s+(Number(b.total_amount)||0),0)});}catch(error){res.status(500).json({message:"Report Summary Failed",error:error.message});}});

router.get("/departments",async(req,res)=>{try{const db=await getDb(); const doctors=await db.collection("doctors").find({}).toArray(); const apps=await db.collection("appointments").find({}).toArray(); const bills=await db.collection("bills").find({}).toArray(); const map=new Map(); for(const d of doctors){if(!map.has(d.department))map.set(d.department,{department:d.department,patients:new Set(),appointments:0,revenue:0});} for(const a of apps){const d=doctors.find(x=>x.doctor_id===a.doctor_id); if(!d)continue; const x=map.get(d.department)||{department:d.department,patients:new Set(),appointments:0,revenue:0}; x.patients.add(a.patient_id); x.appointments++; map.set(d.department,x);} for(const b of bills){const d=doctors.find(x=>x.doctor_id===b.doctor_id); if(!d)continue; const x=map.get(d.department)||{department:d.department,patients:new Set(),appointments:0,revenue:0}; x.revenue+=(Number(b.total_amount)||0); map.set(d.department,x);} res.json([...map.values()].map(x=>({department:x.department,patients:x.patients.size,appointments:x.appointments,revenue:x.revenue})));}catch(error){res.status(500).json({message:"Department Report Failed",error:error.message});}});

router.get("/doctors",async(req,res)=>{try{const db=await getDb(); const doctors=await db.collection("doctors").find({}).toArray(); const apps=await db.collection("appointments").find({}).toArray(); res.json(doctors.map(d=>{const a=apps.filter(x=>x.doctor_id===d.doctor_id); return {doctor:d.name,total:a.length,completed:a.filter(x=>x.status==="COMPLETED").length};}));}catch(error){res.status(500).json({message:"Doctor Report Failed",error:error.message});}});

router.get("/appointments",async(req,res)=>{try{const db=await getDb(); const rows=await db.collection("appointments").find({}).toArray(); const map={}; rows.forEach(a=>map[a.status]=(map[a.status]||0)+1); res.json(Object.entries(map).map(([status,count])=>({status,count})));}catch(error){res.status(500).json({message:"Appointment Report Failed",error:error.message});}});

router.get("/patient/:id",async(req,res)=>{try{const db=await getDb(); const rows=await db.collection("reports").find({patient_id:asId(req.params.id)}).sort({report_id:-1}).toArray(); const out=[]; for(const r of rows){const d=await db.collection("doctors").findOne({doctor_id:r.doctor_id}); out.push({report_id:r.report_id,report_type:r.report_type,report_file:r.report_file,report_date:r.report_date,doctor_name:d?.name||"Unknown"});} res.json(out);}catch(error){res.status(500).json({message:"Patient Reports Fetch Failed",error:error.message});}});

router.get("/doctor/:id",async(req,res)=>{try{const db=await getDb(); const rows=await db.collection("reports").find({doctor_id:asId(req.params.id)}).sort({report_id:-1}).toArray(); res.json(rows.map(r=>({report_id:r.report_id,patient_id:r.patient_id,report_type:r.report_type,report_file:r.report_file,report_date:r.report_date})));}catch(error){res.status(500).json({message:"Doctor Reports Fetch Failed",error:error.message});}});

router.get("/patient-id/:email",async(req,res)=>{try{const db=await getDb(); const p=await db.collection("patients").findOne({email:req.params.email}); res.json({patient_id:p?.patient_id});}catch(error){res.status(500).json({error:error.message});}});
module.exports=router;
