import { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../admin/service/auth.service.js";

export function authenticateAdmin(
    req: Request,
    res: Response,
    next: NextFunction
) {

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized"
        });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized",
        })
    }

    try {
        const payload = verifyAccessToken(token);
        req.adminId = payload.userID

    }
    catch (error) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized",
        });
    }

    next();
}


