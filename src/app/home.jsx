import { router } from 'expo-router';
import { useState } from 'react';
import { Text } from 'react-native';
import AppScreen from '../components/AppScreen';
import AppButton from '../components/AppButton';
import { Heading, Body } from '../components/UI';
import { RecipeCard } from '../components/RecipeCard';
import { mockRecipes } from '../data/mockRecipes';

import AppTextInput from '../components/AppTextInput';
import { CategoryFilter } from '../components/CategoryFilter';
import { filterRecipes } from '../utils/filterRecipes';

export default function HomeScreen() {
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState('All');
    const visibleRecipes = filterRecipes(mockRecipes, query, category);
    function openRecipe(id) {
        router.push({ pathname: '/details', params: { id } });
    }

    function handleLogout() {
        router.dismissTo('/login');
    }

    return (
        <AppScreen>
            <Heading large>My cookbook</Heading>
            <Body>Choose a recipe to see how to make it.</Body>
            {mockRecipes.length === 0 && <Text>No recipes to show yet.</Text>}
            <AppTextInput label="Search recipes" value={query} onChangeText={setQuery} placeholder="Recipe or ingredient" />
            <CategoryFilter selected={category} onChange={setCategory} />
            {mockRecipes.length > 0 && visibleRecipes.length === 0 && <Text>No matching recipes.</Text>}
            {visibleRecipes.map(recipe => (
                <RecipeCard key={recipe.id} recipe={recipe} onOpen={openRecipe} />
            ))}
            <AppButton text="Log out" onPress={handleLogout} />
        </AppScreen>
    );
}
