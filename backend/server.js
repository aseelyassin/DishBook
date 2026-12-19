import "dotenv/config";
import express from "express";
import cors from "cors";
import users from "./routes/users.js";
import auth from "./routes/auth.js";
import recipes from "./routes/recipes.js";
import feed from "./routes/feed.js";
import addStarters from "./lib/starters.js";
import requireAuth from "./middleware/auth.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();
const port = process.env.PORT || 3000;

if (!process.env.DATABASE_URL || !process.env.JWT_SECRET ||
    process.env.JWT_SECRET === "replace-with-a-long-random-secret") {
    throw new Error("Set DATABASE_URL and JWT_SECRET in backend/.env first.");
}

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
    res.json({ message: "DishBook API is running!" });
});

app.use("/users", users);
app.use("/auth", auth);
app.use("/recipes", requireAuth, recipes);
app.use("/feed", requireAuth, feed);

app.use((req, res) => {
    res.status(404).json({ error: "Route not found." });
});
app.use(errorHandler);

await addStarters();
app.listen(port, () => {
    console.log("DishBook API is running on port", port);
});
