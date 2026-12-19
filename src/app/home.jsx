import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { Body, EmptyState, Eyebrow, Feedback, Heading, TextAction } from '../components/UI';
import AppScreen from '../components/AppScreen';
import AppButton from '../components/AppButton';
import AppTextInput from '../components/AppTextInput';
import { CategoryFilter } from '../components/CategoryFilter';
import { RecipeCard } from '../components/RecipeCard';
import { LibraryStatus } from '../components/LibraryStatus';
import { Logo } from '../components/Logo';
import { useAuth } from '../context/AuthContext';
import { useRecipes } from '../context/RecipeContext';
import { filterRecipes } from '../utils/filterRecipes';
import { colors, fonts } from '../theme';

export default function HomeScreen() {
    const { user } = useAuth();
    const { recipes, loading, loadError, notice, setNotice, getRecipe, reload } = useRecipes();
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState('All');
    const [opening, setOpening] = useState(null);
    const [error, setError] = useState('');
    const visibleRecipes = filterRecipes(recipes, query, category);

    async function openRecipe(id) {
        if (opening) return;
        setOpening(id);
        setError('');
        setNotice('');
        try {
            await getRecipe(id);
            router.push({ pathname: '/details', params: { id } });
        } catch (err) {
            setError(err.message);
            if (err.status === 404) reload();
        } finally {
            setOpening(null);
        }
    }

    function clearFilters() {
        setQuery('');
        setCategory('All');
    }

    function addRecipe() {
        clearFilters();
        setNotice('');
        setError('');
        router.push('/recipe-form');
    }

    return (
        <AppScreen>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Logo />
                {!opening && <TextAction title="My profile  ↗" onPress={() => router.push('/profile')} />}
            </View>
            <View style={{ gap: 6 }}>
                <Eyebrow>Hello, {user?.name}!</Eyebrow>
                <Heading large>My cookbook</Heading>
            </View>
            {notice !== '' && (
                <View>
                    <Feedback message={notice} />
                    <TextAction title="Dismiss message" onPress={() => setNotice('')} />
                </View>
            )}
            {error !== '' && <Feedback message={error} error />}
            <LibraryStatus />
            {!loading && !loadError && recipes.length === 0 && (
                <EmptyState
                    title="A fresh page."
                    message="Your cookbook is empty. Add a dish you love to get started."
                    action="Add your first recipe"
                    onAction={addRecipe}
                />
            )}
            {!loading && !loadError && recipes.length > 0 && (
                <>
                    <AppTextInput
                        label="Search your cookbook"
                        placeholder="Recipes or ingredients…"
                        value={query}
                        onChangeText={setQuery}
                        autoCorrect={false}
                        returnKeyType="search"
                    />
                    <CategoryFilter selected={category} onChange={setCategory} />
                    <View
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                        }}
                    >
                        <Text style={{ fontFamily: fonts.medium, color: colors.muted }}>
                            {visibleRecipes.length} of {recipes.length} saved
                        </Text>
                        <AppButton text="+  Add Recipe" onPress={addRecipe} disabled={!!opening} />
                    </View>
                    {visibleRecipes.length === 0 && (
                        <EmptyState
                            title="Nothing cooking here."
                            message="No recipes found. Try another search or category."
                            action="Clear search & filters"
                            onAction={clearFilters}
                        />
                    )}
                    {visibleRecipes.map((recipe) => (
                        <View key={recipe.id}>
                            {opening === recipe.id ? (
                                <View>
                                    <ActivityIndicator color={colors.olive} />
                                    <Body>Opening recipe…</Body>
                                </View>
                            ) : (
                                <RecipeCard recipe={recipe} onOpen={openRecipe} />
                            )}
                        </View>
                    ))}
                </>
            )}
        </AppScreen>
    );
}
