import { router } from 'expo-router';
import { Text } from 'react-native';
import AppScreen from '../components/AppScreen';
import AppButton from '../components/AppButton';
import { Heading, Body } from '../components/UI';
import { RecipeCard } from '../components/RecipeCard';
import { mockRecipes } from '../data/mockRecipes';

export default function HomeScreen() {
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
            {mockRecipes.map(recipe => (
                <RecipeCard key={recipe.id} recipe={recipe} onOpen={openRecipe} />
            ))}
            <AppButton text="Log out" onPress={handleLogout} />
        </AppScreen>
    );
}
