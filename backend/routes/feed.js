import express from "express";
import prisma from "../lib/prismaClient.js";

const router = express.Router();

// Personal notes stay in the owner's cookbook.
const publicFields = {
    id: true, name: true, category: true, description: true, illustration: true,
    minutes: true, servings: true, difficulty: true, ingredients: true, instructions: true,
    userId: true
};

router.get("/", async (req, res) => {
    const recipes = await prisma.recipe.findMany({
        where: { shared: true },
        select: { ...publicFields, user: { select: { name: true } } },
        orderBy: { id: "desc" }
    });

    const account = await prisma.user.findUnique({
        where: { id: req.user.id },
        select: { following: { select: { id: true, name: true } } }
    });

    const week = new Date();
    week.setDate(week.getDate() - 7);
    const saves = await prisma.recipe.groupBy({
        by: ["sourceId"],
        where: { sourceId: { not: null }, createdAt: { gte: week } },
        _count: true
    });

    const feed = recipes.map(recipe => ({
        ...recipe,
        weeklySaves: saves.find(row => row.sourceId === recipe.id)?._count || 0
    }));
    res.json({ recipes: feed, following: account.following });
});

router.param("id", (req, res, next, value) => {
    if (!/^[1-9]\d*$/.test(value) || Number(value) > 2147483647) {
        return res.status(400).json({ error: "Invalid ID." });
    }
    req.itemId = Number(value);
    next();
});

router.post("/:id/save", async (req, res) => {
    const sourceId = req.itemId;
    const userId = req.user.id;
    try {
        const copy = await prisma.$transaction(async db => {
            const recipe = await db.recipe.findFirst({
                where: { id: sourceId, shared: true, userId: { not: userId } },
                select: publicFields
            });
            if (!recipe) return null;

            const saved = await db.recipe.findFirst({ where: { userId, sourceId } });
            if (saved) return saved;

            const { id, ...fields } = recipe;
            return db.recipe.create({ data: { ...fields, userId, sourceId } });
        }, { isolationLevel: "Serializable" });

        if (!copy) return res.status(404).json({ error: "This recipe is unavailable." });
        res.json(copy);
    } catch (error) {
        if (error.code === "P2034") return res.status(409).json({ error: "Try saving again." });
        throw error;
    }
});

router.put("/following/:id", async (req, res) => {
    const cook = await prisma.user.findFirst({
        where: { id: req.itemId, recipes: { some: { shared: true } } },
        select: { id: true, name: true }
    });
    if (!cook || cook.id === req.user.id) {
        return res.status(404).json({ error: "Cook unavailable." });
    }
    await prisma.user.update({
        where: { id: req.user.id },
        data: { following: { connect: { id: cook.id } } }
    });
    res.json(cook);
});

router.delete("/following/:id", async (req, res) => {
    await prisma.user.update({
        where: { id: req.user.id },
        data: { following: { disconnect: { id: req.itemId } } }
    });
    res.status(204).end();
});

export default router;
