import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../lib/prismaClient.js";
import { loginSchema } from "../lib/accountSchema.js";
import validate from "../middleware/validation.js";

const router = express.Router();

router.post("/", validate(loginSchema), async (req, res) => {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
        return res.status(401).json({ error: "Incorrect email or password." });
    }

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
        algorithm: "HS256",
        expiresIn: "1h"
    });

    res.json({
        token,
        user: { id: user.id, name: user.name, email: user.email }
    });
});

export default router;
