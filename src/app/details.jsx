import { router, useLocalSearchParams } from 'expo-router';
import AppScreen from '../components/AppScreen';
import AppButton from '../components/AppButton';
import { FoodArt } from '../components/FoodArt';
import { Body, Heading } from '../components/UI';
import { mockRecipes } from '../data/mockRecipes';

export default function RecipeDetailsScreen() {
    const { id } = useLocalSearchParams();
    const recipe = mockRecipes.find(item => item.id === id);

    function goBack() {
        router.dismissTo('/home');
    }

    if (!recipe) {
        return (
            <AppScreen>
                <Heading>Recipe not found</Heading>
                <AppButton text="Back to recipes" onPress={goBack} />
            </AppScreen>
        );
    }

    return (
        <AppScreen>
            <AppButton text="Back to recipes" onPress={goBack} />
            <FoodArt kind={recipe.illustration} height={220} />
            <Heading large>{recipe.name}</Heading>
            <Body>{recipe.category} · {recipe.minutes} min · {recipe.servings} serving(s)</Body>
            <Body>{recipe.description}</Body>
            <Heading>Ingredients</Heading>
            {recipe.ingredients.map((ingredient, index) => (
                <Body key={index}>• {ingredient}</Body>
            ))}
            <Heading>Instructions</Heading>
            {recipe.instructions.map((step, index) => (
                <Body key={index}>{index + 1}. {step}</Body>
            ))}
            {recipe.notes && <Body>{recipe.notes}</Body>}
        </AppScreen>
    );
}
