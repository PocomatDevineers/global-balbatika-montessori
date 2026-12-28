import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import Admin from "../admin/model/admin.model.js";
import { hashPassword } from "../admin/service/auth.service.js";
import { env } from "../config/env.js";

async function seedAdmin() {

    try {

        await connectDB();

        const doesAdminExist = await Admin.findOne({
            email: env.SEED_ADMIN_EMAIL.toLowerCase()
        });

        if (doesAdminExist) {
            console.log("Admin already Exist.")
            return;
        }

        const seedPassword = await hashPassword(env.SEED_ADMIN_PASSWORD);

        await Admin.create({
            name: env.SEED_ADMIN_NAME,
            email: env.SEED_ADMIN_EMAIL.toLowerCase(),
            password: seedPassword
        })
        console.log("Admin created");

        return;
    }
    catch (error) {
        console.error("Seeding failed:", error);
        process.exitCode = 1;
    }
    finally {
        await mongoose.disconnect();
    }
}

seedAdmin()