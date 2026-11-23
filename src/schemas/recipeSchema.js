import { z } from 'zod';
import { categories } from '../types/recipe.js';
export const recipeSchema = z.object({
    id: z.string().min(1),
    name: z.string().trim().min(1, 'Recipe name is required.').max(100, 'Keep the name under 100 characters.'),
    category: z.enum(categories),
    minutes: z.number().int('Use a whole number of minutes.').positive('Preparation time must be positive.').max(1440, 'Use 1440 minutes or fewer.'),
    difficulty: z.enum(['Easy', 'Medium', 'Hard']),
    servings: z.number().int().positive(),
    illustration: z.enum(['wrap', 'salad', 'pancakes', 'pasta', 'cake', 'hummus']),
    description: z.string(),
    ingredients: z.array(z.string().trim().min(1)).min(1, 'Add at least one ingredient.'),
    instructions: z.array(z.string().trim().min(1)).min(1, 'Add at least one cooking step.'),
    notes: z.string().optional(),
});
export const recipeCollectionSchema = z.array(recipeSchema).refine(recipes => new Set(recipes.map(recipe => recipe.id)).size === recipes.length, 'The saved collection contains duplicate recipe IDs.');
export function linesToList(text) {
    return text.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
}
export const recipeFormSchema = z.object({
    name: recipeSchema.shape.name,
    category: recipeSchema.shape.category,
    minutes: z.string().trim().min(1, 'Preparation time is required.').regex(/^\d+$/, 'Enter a positive whole number.').transform(Number).pipe(recipeSchema.shape.minutes),
    difficulty: recipeSchema.shape.difficulty,
    ingredients: z.string().transform(linesToList).pipe(recipeSchema.shape.ingredients),
    instructions: z.string().transform(linesToList).pipe(recipeSchema.shape.instructions),
    notes: z.string().trim(),
});
