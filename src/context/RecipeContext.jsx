import { createContext, useContext, useState, useEffect, useRef } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { mockRecipes } from '../data/mockRecipes';
import { loadRecipes, saveRecipes } from '../utils/recipeStore';
const RecipeContext = createContext(null);
export function RecipeProvider({ children }) {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const savingRef = useRef(false);
    const [loadError, setLoadError] = useState('');
    const [notice, setNotice] = useState('');
    const [loadAttempt, setLoadAttempt] = useState(0);
    function reload() {
        setLoading(true);
        setLoadError('');
        setLoadAttempt(attempt => attempt + 1);
    }
    useEffect(() => {
        let active = true;
        async function readSavedRecipes() {
            try {
                const savedRecipes = await loadRecipes(AsyncStorage, mockRecipes);
                if (active)
                    setRecipes(savedRecipes);
            }
            catch {
                if (active)
                    setLoadError('Your recipes could not be loaded. Your saved data has not been replaced. Please try again.');
            }
            finally {
                if (active)
                    setLoading(false);
            }
        }
        void readSavedRecipes();
        return () => { active = false; };
    }, [loadAttempt]);
    async function saveCollection(nextRecipes, message) {
        if (savingRef.current)
            throw new Error('A save is already in progress.');
        savingRef.current = true;
        setSaving(true);
        try {
            await saveRecipes(AsyncStorage, nextRecipes);
            setRecipes(nextRecipes);
            setNotice(message);
        }
        finally {
            savingRef.current = false;
            setSaving(false);
        }
    }
    async function saveRecipe(input, id) {
        if (id) {
            const existing = recipes.find(recipe => recipe.id === id);
            if (!existing)
                throw new Error('Recipe not found.');
            const editedRecipe = { ...existing, ...input };
            const updatedRecipes = recipes.map(recipe => recipe.id === id ? editedRecipe : recipe);
            await saveCollection(updatedRecipes, 'Recipe updated. Your changes are saved.');
            return editedRecipe;
        }
        const newRecipe = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
            servings: 2,
            illustration: 'salad',
            description: 'A recipe from your own kitchen.',
            ...input,
        };
        await saveCollection([...recipes, newRecipe], 'Recipe added to your cookbook.');
        return newRecipe;
    }
    async function deleteRecipe(id) {
        const remainingRecipes = recipes.filter(recipe => recipe.id !== id);
        if (remainingRecipes.length === recipes.length)
            throw new Error('Recipe not found.');
        await saveCollection(remainingRecipes, 'Recipe deleted from your cookbook.');
    }
    return <RecipeContext.Provider value={{ recipes, loading, saving, loadError, notice, setNotice, reload, saveRecipe, deleteRecipe }}>{children}</RecipeContext.Provider>;
}
export function useRecipes() {
    const context = useContext(RecipeContext);
    if (!context)
        throw new Error('useRecipes must be used inside RecipeProvider.');
    return context;
}
