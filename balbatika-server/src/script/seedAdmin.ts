import mongoose from "mongoose";
import { connectDB } from "../config/db";
import Admin from "../admin/model/admin.model";

const ADMIN_NAME = "Ankit Ale"
const ADMIN_EMAIL = "ankitaleth.r1@gmail.com"
const ADMIN_PASSWORD = "1234567890"

async function seedAdmin() {

    try {

        await connectDB();

        const doesAdminExist = await Admin.findOne({
            email: ADMIN_EMAIL.toLocaleLowerCase()
        });

        if (doesAdminExist) {
            console.log("Admin already Exist.")
            return;
        }

        


    }
}