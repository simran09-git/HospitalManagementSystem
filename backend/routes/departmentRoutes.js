const express = require("express");
const router = express.Router();
const { getDb, nextId, asId } = require("../db");

router.post("/add", async(req,res) => {
    try {
        const { department_name, description } = req.body;
        const db = await getDb();
        await db.collection("departments").insertOne({ department_id:await nextId("departments"), department_name, description });
        res.json({ message:"Department Added Successfully" });
    } catch(error) {
        res.status(500).json({ message:"Department Add Failed", error:error.message });
    }
});

router.get("/", async(req,res) => {
    try {
        const db = await getDb();
        const rows = await db.collection("departments").find({}).sort({ department_id:1 }).toArray();
        res.json(rows.map(r => ({ id:r.department_id, name:r.department_name, description:r.description })));
    } catch(error) {
        res.status(500).json({ message:"Department Fetch Failed", error:error.message });
    }
});

router.delete("/:id", async(req,res) => {
    try {
        const db = await getDb();
        await db.collection("departments").deleteOne({ department_id:asId(req.params.id) });
        res.json({ message:"Department Deleted Successfully" });
    } catch(error) {
        res.status(500).json({ message:"Department Delete Failed", error:error.message });
    }
});

module.exports = router;
