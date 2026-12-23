import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { env } from "../../config/env"
import Admin from "../model/admin.model";

const NO_OF_SALT = 10;


export async function hashPassword(password: string): Promise<string> {
    const hashPassword = await bcrypt.hash(password, NO_OF_SALT);

    return hashPassword;
}

export async function comparePassword(typedPassword: string, hashedPassword: string): Promise<boolean> {

    const isPasswordCorrect = await bcrypt.compare(typedPassword, hashedPassword);

    return isPasswordCorrect;
}

export function generateAccessToken(userID: string): string {

    return jwt.sign(
        { userID },
        env.ACCESS_TOKEN_SECRET,
        { expiresIn: env.ACCESS_TOKEN_TTL }
    );
}

export function generateRefreshToken(userID: string): string {

    return jwt.sign(
        { userID },
        env.REFRESH_TOKEN_SECRET,
        { expiresIn: env.REFRESH_TOKEN_TTL }
    );
}

async function adminLogin(email: string, password: string) {
    try {
        const admin = await Admin.findOne({
            email: email.toLowerCase(),
        }).select("+password");
        
        if(!admin){
            throw new Error("invalid Email or Password");
        }

        const isPasswordCorrect = await comparePassword(password, admin.password);

        if (!isPasswordCorrect) {
            throw new Error("invalid Email or Password");
        }

        const accessToken = generateAccessToken(admin._id.toString())
        const refreshToken = generateRefreshToken(admin._id.toString())

        admin.refreshToken = refreshToken

        await admin.save();

        return { accessToken, refreshToken };

    }
    catch (error) {
        console.error("Admin Login Error:", error);
        throw error;
    }
}
