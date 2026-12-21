const { MongoClient } = require('mongodb');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';
const DB_NAME = process.env.MONGO_DB_NAME || 'siddhi_lifecare';

let client;
let db;
let indexesReady = false;

async function getDb() {
    if (db) return db;

    client = new MongoClient(MONGO_URI);
    await client.connect();
    db = client.db(DB_NAME);

    if (!indexesReady) {
        await ensureIndexes(db);
        indexesReady = true;
    }

    console.log(`MongoDB Connected: ${DB_NAME}`);
    return db;
}

async function ensureIndexes(database) {
    await database.collection('patients').createIndex({ patient_id: 1 }, { unique: true });
    await database.collection('patients').createIndex({ email: 1 }, { unique: true, sparse: true });

    await database.collection('doctors').createIndex({ doctor_id: 1 }, { unique: true });
    await database.collection('doctors').createIndex({ email: 1 }, { unique: true, sparse: true });

    await database.collection('departments').createIndex({ department_id: 1 }, { unique: true });
    await database.collection('appointments').createIndex({ appointment_id: 1 }, { unique: true });

    // Critical: one doctor cannot have two appointments at the same date/time.
    // MongoDB's unique index also protects against two simultaneous booking requests.
    await database.collection('appointments').createIndex(
        { doctor_id: 1, appointment_date: 1, appointment_time: 1 },
        { unique: true, name: 'unique_doctor_date_time' }
    );

    await database.collection('prescriptions').createIndex({ prescription_id: 1 }, { unique: true });
    await database.collection('bills').createIndex({ bill_id: 1 }, { unique: true });
    await database.collection('medical_records').createIndex({ record_id: 1 }, { unique: true });
    await database.collection('reports').createIndex({ report_id: 1 }, { unique: true });
}

async function nextId(collectionName) {
    const database = await getDb();
    const result = await database.collection('counters').findOneAndUpdate(
        { _id: collectionName },
        { $inc: { seq: 1 } },
        { upsert: true, returnDocument: 'after' }
    );
    return result?.seq ?? result?.value?.seq;
}

function asId(value) {
    const n = Number(value);
    return Number.isNaN(n) ? value : n;
}

module.exports = {
    getDb,
    nextId,
    asId,
    DB_NAME,
    MONGO_URI
};
