// MongoDB connection helper kept for compatibility with the original project structure.
const { getDb } = require("./db");

module.exports = async function connectDB() {
    return getDb();
};
