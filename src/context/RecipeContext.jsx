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
    const [section, setSection] = useState('Feed');
    const [feed, setFeed] = useState([]);
    const [following, setFollowing] = useState([]);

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
                const community = await api('/feed', 'GET', undefined, token);
                if (active) {
                    setRecipes(data);
                    setFeed(community.recipes);
                    setFollowing(community.following);
                }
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

    async function communityRequest(path, method) {
        try {
            return await api('/feed' + path, method, undefined, token);
        } catch (error) {
            if (error.status === 401) logout('Your session ended. Please log in again.');
            throw error;
        }
    }

    async function toggleFollow(cookId) {
        const followed = following.some((cook) => cook.id === cookId);
        const cook = await communityRequest('/following/' + cookId, followed ? 'DELETE' : 'PUT');
        if (followed) setFollowing((list) => list.filter((item) => item.id !== cookId));
        else setFollowing((list) => [...list, cook]);
    }

    async function saveCopy(id) {
        const copy = await communityRequest('/' + id + '/save', 'POST');
        setRecipes((list) => [copy, ...list.filter((item) => item.id !== copy.id)]);
        setFeed((list) =>
            list.map((item) => (item.id === id ? { ...item, weeklySaves: item.weeklySaves + 1 } : item))
        );
        setNotice('Saved a private copy to My cookbook.');
    }

    async function getRecipe(id) {
        const recipe = await request('/' + id, 'GET');
        setRecipes((list) => list.map((item) => (item.id === id ? recipe : item)));
        return recipe;
    }

    async function saveRecipe(input, id) {
        setSaving(true);
        try {
            const saved = await request(id ? '/' + id : '', id ? 'PATCH' : 'POST', input);
            if (id) {
                setRecipes((list) => list.map((item) => (item.id === id ? saved : item)));
                setNotice('Recipe updated.');
            } else {
                setRecipes((list) => [saved, ...list]);
                setNotice(saved.shared ? 'Recipe shared with the feed.' : 'Recipe saved privately.');
            }
            setSection('Cookbook');
            reload();
            return saved;
        } finally {
            setSaving(false);
        }
    }

    async function deleteRecipe(id) {
        setSaving(true);
        try {
            await request('/' + id, 'DELETE');
            setRecipes((list) => list.filter((item) => item.id !== id));
            setSection('Cookbook');
            reload();
            setNotice('Recipe deleted.');
        } finally {
            setSaving(false);
        }
    }

    const value = {
        section,
        setSection,
        feed,
        following,
        toggleFollow,
        saveCopy,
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
