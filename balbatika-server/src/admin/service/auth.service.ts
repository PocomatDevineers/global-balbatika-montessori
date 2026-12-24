import bcrypt from "bcrypt";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { env } from "../../config/env.js";
import Admin from "../model/admin.model.js";
import { AppError } from "../../util/app.errow.js";

const NO_OF_SALT = 10;


interface AccessTokenPayLoad extends JwtPayload {
    userID: string;
}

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

export async function adminLogin(email: string, password: string): Promise<{ accessToken: string; refreshToken: string }> {

    const admin = await Admin.findOne({
        email: email.toLowerCase(),
    }).select("+password");

    if (!admin) {
        throw new AppError("invalid Email or Password", 401);
    }

    const isPasswordCorrect = await comparePassword(password, admin.password);

    if (!isPasswordCorrect) {
        throw new AppError("invalid Email or Password", 401);
    }

    const accessToken = generateAccessToken(admin._id.toString())
    const refreshToken = generateRefreshToken(admin._id.toString())

    admin.refreshToken = refreshToken
    await admin.save();

    return { accessToken, refreshToken };

}

export function verifyAccessToken(accessToken: string): AccessTokenPayLoad {

    return jwt.verify(accessToken, env.ACCESS_TOKEN_SECRET) as AccessTokenPayLoad;
}

