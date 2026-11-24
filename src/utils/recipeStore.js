import { recipeCollectionSchema } from '../schemas/recipeSchema.js';
export const STORAGE_KEY = '@dishbook_recipes_v1';
export async function loadRecipes(storage, sampleRecipes) {
    const saved = await storage.getItem(STORAGE_KEY);
    if (saved !== null) {
        return recipeCollectionSchema.parse(JSON.parse(saved));
    }
    await saveRecipes(storage, sampleRecipes);
    return sampleRecipes;
}
export async function saveRecipes(storage, recipes) {
    await storage.setItem(STORAGE_KEY, JSON.stringify(recipes));
}
