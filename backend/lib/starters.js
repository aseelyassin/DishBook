import prisma from "./prismaClient.js";
import bcrypt from "bcryptjs";
import { randomUUID } from "node:crypto";

const dishes = [
    {
        name: "Lemon hummus", illustration: "hummus", category: "Snacks", minutes: 10, servings: 4,
        description: "Cold water and a good squeeze of lemon make this dip light and bright.",
        ingredients: ["1 can chickpeas, drained", "3 tbsp tahini", "Juice of 1 lemon", "1 small garlic clove", "3 tbsp ice water", "1 tbsp olive oil", "Salt, paprika and parsley", "Warm pita"],
        instructions: ["Reserve a few chickpeas. Blend the rest with tahini, garlic, lemon juice and a pinch of salt.", "Add ice water a spoonful at a time and blend until smooth.", "Spread in a bowl. Finish with chickpeas, olive oil, paprika and parsley. Serve with pita."]
    },
    {
        name: "Chocolate raspberry cake", illustration: "cake", category: "Dessert", minutes: 65, servings: 6,
        description: "A small chocolate cake with a soft center and a silky ganache.",
        ingredients: ["120 g flour", "30 g cocoa powder", "110 g sugar", "1 tsp baking powder", "1 egg", "120 ml milk", "60 ml sunflower oil", "80 g dark chocolate", "60 ml cream", "Fresh raspberries"],
        instructions: ["Heat the oven to 175°C. Grease and line an 18 cm round pan.", "Mix the dry ingredients. Whisk the egg, milk and oil together, then stir into the dry mix.", "Pour into the pan and bake for 25–30 minutes until a toothpick comes out clean. Cool completely.", "Heat the cream just until steaming. Pour over chopped chocolate, wait two minutes and stir. Spread over the cake and top with raspberries."]
    },
    {
        name: "Golden halloumi wraps", illustration: "wrap", category: "Lunch", minutes: 15, servings: 2,
        description: "A quick lunch with crisp vegetables, salty grilled halloumi and mint yogurt.",
        ingredients: ["2 large thin pitas", "150 g halloumi", "1 tomato", "1 cucumber", "4 lettuce leaves", "3 tbsp plain yogurt", "A few mint leaves"],
        instructions: ["Slice the halloumi and cook in a hot pan until golden on both sides.", "Slice the tomato and cucumber. Mix chopped mint into the yogurt.", "Warm the pitas and spread with yogurt. Add lettuce, vegetables and halloumi. Fold the bottoms in and roll tightly."]
    },
    {
        name: "Fattoush with toasted pita", illustration: "salad", category: "Lunch", minutes: 15, servings: 2,
        description: "Add the sumac dressing just before serving so the toasted pita stays crisp.",
        ingredients: ["1 thin pita", "1 small romaine heart", "2 tomatoes", "1 cucumber", "3 radishes", "A handful of mint leaves", "2 tbsp lemon juice", "2 tbsp olive oil", "1 tsp sumac", "Salt"],
        instructions: ["Toast the pita until crisp. Let it cool, then break into pieces.", "Chop the lettuce, tomatoes and cucumber. Slice the radishes and add mint.", "Whisk the lemon juice, oil, sumac and salt. Toss everything together with the pita."]
    },
    {
        name: "Sunday berry pancakes", illustration: "pancakes", category: "Breakfast", minutes: 20, servings: 2,
        description: "A short stack for slow mornings, finished with berries and maple syrup.",
        ingredients: ["1 cup flour", "1 tsp baking powder", "1 tbsp sugar", "1 egg", "¾ cup milk", "1 tbsp melted butter", "½ cup strawberries and blueberries", "Maple syrup"],
        instructions: ["Stir the flour, baking powder and sugar together.", "Whisk the egg, milk and butter. Fold into the dry mix until just combined.", "Pour small rounds into a warm nonstick pan. When the bubbles pop, flip and cook until golden and cooked through.", "Stack and serve with berries and maple syrup."]
    },
    {
        name: "Tomato basil spaghetti", illustration: "pasta", category: "Dinner", minutes: 25, servings: 2,
        description: "Garlic, ripe tomatoes and fresh basil. Save a splash of pasta water for the sauce.",
        ingredients: ["180 g spaghetti", "2 tbsp olive oil", "2 cloves garlic, sliced", "400 g crushed tomatoes", "A pinch of chili flakes", "Fresh basil", "Salt and grated Parmesan"],
        instructions: ["Cook the spaghetti in salted boiling water until al dente. Reserve half a cup of cooking water before draining.", "Meanwhile, soften the garlic and chili in olive oil over medium heat for a minute.", "Add the tomatoes and salt. Simmer for 12 minutes, stirring occasionally.", "Toss the spaghetti with the sauce and a splash of cooking water. Finish with torn basil and Parmesan."]
    }
];

export default async function addStarters() {
    const email = "kitchen@dishbook.invalid";
    const kitchen = await prisma.user.findUnique({ where: { email } });
    if (kitchen) return;

    await prisma.user.create({
        data: {
            name: "DishBook Kitchen",
            email,
            passwordHash: await bcrypt.hash(randomUUID(), 10),
            recipes: {
                create: dishes.map(dish => ({ ...dish, shared: true, difficulty: "Easy" }))
            }
        }
    });
}
