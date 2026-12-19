import { z } from 'zod';
import { categories } from '../types/recipe.js';

function linesToList(text) {
    return text.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
}

export const recipeFormSchema = z.object({
    name: z.string().trim().min(1, 'Enter a recipe name.').max(100),
    category: z.enum(categories),
    minutes: z.string().trim().regex(/^\d+$/, 'Enter a whole number of minutes.')
        .transform(Number).pipe(z.number().min(1, 'Enter at least 1 minute.').max(1440, 'Use 1440 minutes or fewer.')),
    servings: z.string().trim().regex(/^\d+$/, 'Enter a whole number.')
        .transform(Number).pipe(z.number().min(1, 'Enter at least 1 serving.').max(100, 'Use 100 servings or fewer.')),
    illustration: z.union([z.enum(['none', 'wrap', 'salad', 'pancakes', 'pasta', 'cake', 'hummus']),
        z.string().startsWith('data:image/jpeg;base64,').max(850000)]),
    shared: z.boolean().default(false),
    description: z.string().trim().max(200),
    difficulty: z.enum(['Easy', 'Medium', 'Hard']),
    ingredients: z.string().transform(linesToList).pipe(z.array(z.string()).min(1, 'Add at least one ingredient.')),
    instructions: z.string().transform(linesToList).pipe(z.array(z.string()).min(1, 'Add at least one cooking step.')),
    notes: z.string().trim()
});
