import express from "express";
import * as z from "zod";
import prisma from "../lib/prismaClient.js";
import validate from "../middleware/validation.js";

const router = express.Router();

const createSchema = z.strictObject({
    name: z.string().trim().min(1, "Enter a recipe name.").max(100),
    category: z.enum(["Breakfast", "Lunch", "Dinner", "Dessert", "Snacks"]),
    minutes: z.number().int().min(1, "Enter at least one minute.").max(1440),
    difficulty: z.enum(["Easy", "Medium", "Hard"]),
    servings: z.number().int().min(1).max(100).optional(),
    illustration: z.union([
        z.enum(["none", "wrap", "salad", "pancakes", "pasta", "cake", "hummus"]),
        z.string().max(850000).regex(/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+={0,2}$/, "Choose a smaller JPEG photo.")
    ]).optional(),
    shared: z.boolean().optional(),
    description: z.string().trim().max(200).optional(),
    ingredients: z.array(z.string().trim().min(1, "Enter an ingredient."))
        .min(1, "Add at least one ingredient."),
    instructions: z.array(z.string().trim().min(1, "Enter a cooking step."))
        .min(1, "Add at least one cooking step."),
    notes: z.string().trim().optional()
});

const updateSchema = createSchema.partial().refine(data => {
    return Object.keys(data).length > 0;
}, { message: "Send at least one field to update." });

router.param("id", (req, res, next, value) => {
    if (!/^[1-9]\d*$/.test(value) || Number(value) > 2147483647) {
        return res.status(400).json({ error: "Invalid recipe ID." });
    }
    req.recipeId = Number(value);
    next();
});

router.get("/", async (req, res) => {
    const recipes = await prisma.recipe.findMany({
        where: { userId: req.user.id },
        orderBy: { id: "desc" }
    });
    res.json(recipes);
});

router.get("/:id", async (req, res) => {
    const recipe = await prisma.recipe.findUnique({
        where: { id: req.recipeId, userId: req.user.id }
    });

    if (!recipe) {
        return res.status(404).json({ error: "Recipe not found." });
    }
    res.json(recipe);
});

router.post("/", validate(createSchema), async (req, res) => {
    const recipe = await prisma.recipe.create({
        data: { ...req.body, userId: req.user.id }
    });
    res.status(201).json(recipe);
});

router.patch("/:id", validate(updateSchema), async (req, res) => {
    const recipe = await prisma.recipe.update({
        where: { id: req.recipeId, userId: req.user.id },
        data: req.body
    });
    res.json(recipe);
});

router.delete("/:id", async (req, res) => {
    await prisma.recipe.delete({
        where: { id: req.recipeId, userId: req.user.id }
    });
    res.status(204).end();
});

// Prisma returns P2025 when an update or delete finds no matching recipe.
router.use((error, req, res, next) => {
    if (error.code === "P2025") {
        return res.status(404).json({ error: "Recipe not found." });
    }
    next(error);
});

export default router;
