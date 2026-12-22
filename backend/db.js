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


// ======================================
// CREATE DATABASE INDEXES
// ======================================

async function ensureIndexes(database) {

    await database.collection('patients')
        .createIndex({ patient_id: 1 }, { unique: true });

    await database.collection('patients')
        .createIndex({ email: 1 }, { unique: true, sparse: true });

    await database.collection('doctors')
        .createIndex({ doctor_id: 1 }, { unique: true });

    await database.collection('doctors')
        .createIndex({ email: 1 }, { unique: true, sparse: true });

    await database.collection('departments')
        .createIndex({ department_id: 1 }, { unique: true });

    await database.collection('appointments')
        .createIndex({ appointment_id: 1 }, { unique: true });

    await database.collection('appointments').createIndex(
        {
            doctor_id: 1,
            appointment_date: 1,
            appointment_time: 1
        },
        {
            unique: true,
            name: 'unique_doctor_date_time'
        }
    );

    await database.collection('prescriptions')
        .createIndex({ prescription_id: 1 }, { unique: true });

    await database.collection('bills')
        .createIndex({ bill_id: 1 }, { unique: true });

    await database.collection('medical_records')
        .createIndex({ record_id: 1 }, { unique: true });

    await database.collection('reports')
        .createIndex({ report_id: 1 }, { unique: true });
}


// ======================================
// GENERATE NEXT UNIQUE ID
// ======================================

async function nextId(collectionName) {

    const database = await getDb();

    const idFields = {

        patients: 'patient_id',
        doctors: 'doctor_id',
        departments: 'department_id',
        appointments: 'appointment_id',
        prescriptions: 'prescription_id',
        bills: 'bill_id',
        medical_records: 'record_id',
        reports: 'report_id'

    };

    const idField = idFields[collectionName];

    if (!idField) {
        throw new Error(`Unknown collection: ${collectionName}`);
    }

    const collection = database.collection(collectionName);

    const counters = database.collection('counters');

    // Find highest existing ID
    const lastRecord = await collection.findOne(
        {},
        {
            sort: {
                [idField]: -1
            },
            projection: {
                [idField]: 1
            }
        }
    );

    const highestId = Number(lastRecord?.[idField] || 0);

    // Synchronize counter with existing records
    await counters.updateOne(
        {
            _id: collectionName
        },
        {
            $max: {
                seq: highestId
            }
        },
        {
            upsert: true
        }
    );

    // Generate next ID
    const result = await counters.findOneAndUpdate(
        {
            _id: collectionName
        },
        {
            $inc: {
                seq: 1
            }
        },
        {
            returnDocument: 'after'
        }
    );

    return result.seq;
}


// ======================================
// CONVERT ID
// ======================================

function asId(value) {

    const n = Number(value);

    return Number.isNaN(n) ? value : n;

}


// ======================================
// EXPORT MODULES
// ======================================

module.exports = {

    getDb,
    nextId,
    asId,
    DB_NAME,
    MONGO_URI

};