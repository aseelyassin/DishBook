import { createContext, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { api } from '../utils/api';

const RecipeContext = createContext(null);

export function RecipeProvider({ children }) {
    const { token, logout } = useAuth();
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(!!token);
    const [loadError, setLoadError] = useState('');
    const [notice, setNotice] = useState('');
    const [saving, setSaving] = useState(false);
    const [attempt, setAttempt] = useState(0);

    async function request(path, method, body) {
        try {
            return await api('/recipes' + path, method, body, token);
        } catch (error) {
            if (error.status === 401) logout('Your session ended. Please log in again.');
            throw error;
        }
    }

    function reload() {
        setAttempt((previous) => previous + 1);
    }

    useEffect(() => {
        if (!token) return;
        let active = true;

        async function load() {
            setLoading(true);
            setLoadError('');
            try {
                const data = await api('/recipes', 'GET', undefined, token);
                if (active) setRecipes(data);
            } catch (error) {
                if (!active) return;
                if (error.status === 401) logout('Your session ended. Please log in again.');
                else setLoadError(error.message);
            } finally {
                if (active) setLoading(false);
            }
        }

        load();
        return () => {
            active = false;
        };
    }, [token, attempt, logout]);

    async function getRecipe(id) {
        const recipe = await request('/' + id, 'GET');
        setRecipes((list) => list.map((item) => (item.id === id ? recipe : item)));
        return recipe;
    }

    async function saveRecipe(input, id) {
        setSaving(true);
        try {
            if (id) {
                const edited = await request('/' + id, 'PATCH', input);
                setRecipes((list) => list.map((item) => (item.id === id ? edited : item)));
                setNotice('Recipe updated.');
                return edited;
            }

            const added = await request('', 'POST', input);
            setRecipes((list) => [added, ...list]);
            setNotice('Recipe added to your cookbook.');
            return added;
        } finally {
            setSaving(false);
        }
    }

    async function deleteRecipe(id) {
        setSaving(true);
        try {
            await request('/' + id, 'DELETE');
            setRecipes((list) => list.filter((item) => item.id !== id));
            setNotice('Recipe deleted.');
        } finally {
            setSaving(false);
        }
    }

    const value = {
        recipes,
        loading,
        loadError,
        reload,
        saving,
        notice,
        setNotice,
        getRecipe,
        saveRecipe,
        deleteRecipe,
    };
    return <RecipeContext.Provider value={value}>{children}</RecipeContext.Provider>;
}

export function useRecipes() {
    return useContext(RecipeContext);
}
