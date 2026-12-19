import express from "express";
import bcrypt from "bcryptjs";
import prisma from "../lib/prismaClient.js";
import { registerSchema } from "../lib/accountSchema.js";
import validate from "../middleware/validation.js";

const router = express.Router();

router.post("/", validate(registerSchema), async (req, res) => {
    const { name, email, password } = req.body;
    const passwordHash = await bcrypt.hash(password, 10);

    try {
        const user = await prisma.user.create({
            data: { name, email, passwordHash },
            select: { id: true, name: true, email: true }
        });
        res.status(201).json(user);
    } catch (error) {
        if (error.code === "P2002") {
            return res.status(409).json({ error: "This email is already registered." });
        }
        throw error;
    }
});

export default router;
