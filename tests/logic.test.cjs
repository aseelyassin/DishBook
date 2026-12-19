const assert = require('node:assert/strict');
const { test } = require('node:test');
const { recipeFormSchema } = require('../src/schemas/recipeSchema.js');
const { loginSchema, registerSchema } = require('../src/schemas/accountSchema.js');
const { filterRecipes } = require('../src/utils/filterRecipes.js');

const form = {
    name: 'Toast', category: 'Breakfast', minutes: '5', difficulty: 'Easy',
    servings: '2', illustration: 'wrap', description: '', notes: '',
    ingredients: ' bread \n\n butter ', instructions: ' Toast bread. \n\n Spread butter. '
};

test('recipe form prepares numbers and lists for the API', () => {
    const recipe = recipeFormSchema.parse(form);
    assert.deepEqual(recipe.ingredients, ['bread', 'butter']);
    assert.deepEqual(recipe.instructions, ['Toast bread.', 'Spread butter.']);
    assert.equal(recipe.minutes, 5);
    assert.equal(recipe.servings, 2);
});

test('bad times, portions and missing fields stop a save', () => {
    for (const minutes of ['', '0', '-1', '1.5', 'abc', '1441']) {
        assert.equal(recipeFormSchema.safeParse({ ...form, minutes }).success, false);
    }
    for (const field of ['name', 'category', 'ingredients', 'instructions', 'servings', 'illustration']) {
        assert.equal(recipeFormSchema.safeParse({ ...form, [field]: ' ' }).success, false);
    }
});

test('search by name or ingredient combines with category', () => {
    const recipes = [recipeFormSchema.parse(form)];
    assert.equal(filterRecipes(recipes, ' TOAST ', 'All').length, 1);
    assert.equal(filterRecipes(recipes, 'butter', 'Breakfast').length, 1);
    assert.equal(filterRecipes(recipes, 'butter', 'Dinner').length, 0);
    assert.deepEqual(filterRecipes([], '', 'All'), []);
});

test('registration checks the name and login only sends email and password', () => {
    const account = { name: ' Maya ', email: ' MAYA@example.com ', password: 'x'.repeat(10) };
    assert.equal(registerSchema.parse(account).name, 'Maya');
    assert.equal(registerSchema.safeParse({ ...account, name: ' ' }).success, false);
    assert.deepEqual(loginSchema.parse(account), { email: 'maya@example.com', password: account.password });
    assert.equal(loginSchema.safeParse({ ...account, email: 'maya' }).success, false);
    assert.equal(loginSchema.safeParse({ ...account, password: 'short' }).success, false);
});
