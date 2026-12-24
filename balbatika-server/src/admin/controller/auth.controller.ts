import { Request, Response } from "express";
import { adminLogin } from "../service/auth.service.js";
import { AppError } from "../../util/app.errow.js";

export async function adminLoginController(
    req: Request,
    res: Response
) {
    try {
        const { email, password } = req.body;

        if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and Password are required"
            })
        }

        const result = await adminLogin(email, password);

        return res.status(200).json({
            success: true,
            message: "Successful",
            data: result
        })
    }
    catch (error) {
        if (error instanceof AppError) {
            return res.status(error.statusCode).json({
                success: false,
                message: error.message
            });
        }
        console.error("Admin login error:", error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong",
        });
    }
}
