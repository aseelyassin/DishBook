import { createContext, useContext, useState } from 'react';
import { mockRecipes } from '../data/mockRecipes';
const RecipeContext = createContext(null);
export function RecipeProvider({ children }) {
    const [recipes, setRecipes] = useState(mockRecipes);
    const [notice, setNotice] = useState('');

    function saveCollection(nextRecipes, message) {
        setRecipes(nextRecipes);
        setNotice(message);
    }

    async function saveRecipe(input, id) {
        if (id) {
            const existing = recipes.find(recipe => recipe.id === id);
            if (!existing)
                throw new Error('Recipe not found.');
            const editedRecipe = { ...existing, ...input };
            const updatedRecipes = recipes.map(recipe => recipe.id === id ? editedRecipe : recipe);
            saveCollection(updatedRecipes, 'Recipe updated.');
            return editedRecipe;
        }
        const newRecipe = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
            servings: 2,
            illustration: 'salad',
            description: 'A recipe from your own kitchen.',
            ...input,
        };
        saveCollection([...recipes, newRecipe], 'Recipe added to your cookbook.');
        return newRecipe;
    }
    async function deleteRecipe(id) {
        const remainingRecipes = recipes.filter(recipe => recipe.id !== id);
        if (remainingRecipes.length === recipes.length)
            throw new Error('Recipe not found.');
        saveCollection(remainingRecipes, 'Recipe deleted from your cookbook.');
    }
    return <RecipeContext.Provider value={{ recipes, loading: false, saving: false, loadError: '', notice, setNotice, saveRecipe, deleteRecipe }}>{children}</RecipeContext.Provider>;
}
export function useRecipes() {
    const context = useContext(RecipeContext);
    if (!context)
        throw new Error('useRecipes must be used inside RecipeProvider.');
    return context;
}
