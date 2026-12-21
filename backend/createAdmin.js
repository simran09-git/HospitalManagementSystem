const { getDb } = require("./db");
const bcrypt = require("bcrypt");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function createAdmin() {
    try {
        const password = await new Promise(resolve => {
            rl.question("Enter new Admin password: ", resolve);
        });

        if (password.length < 8) {
            console.log("Password must be at least 8 characters.");
            return;
        }

        const db = await getDb();
        const hashedPassword = await bcrypt.hash(password, 12);

        await db.collection("admins").updateOne(
            { email: "admin@siddhilifecare.com" },
            {
                $set: {
                    name: "Admin",
                    email: "admin@siddhilifecare.com",
                    password: hashedPassword,
                    role: "admin"
                }
            },
            { upsert: true }
        );

        console.log("Admin account created successfully!");

    } catch (error) {
        console.error(error);
    } finally {
        rl.close();
        process.exit();
    }
}

createAdmin();