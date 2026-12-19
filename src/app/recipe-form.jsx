import { router, useLocalSearchParams } from 'expo-router';
import { EmptyState, Heading, TextAction } from '../components/UI';
import AppScreen from '../components/AppScreen';
import { LibraryStatus } from '../components/LibraryStatus';
import { RecipeForm } from '../components/RecipeForm';
import { useRecipes } from '../context/RecipeContext';
export default function RecipeFormScreen() {
    const params = useLocalSearchParams();
    const id = params.id ? Number(params.id) : undefined;
    const { recipes, loading, loadError, saving, saveRecipe } = useRecipes();
    const recipe = recipes.find((item) => item.id === id);
    const isEditing = params.id !== undefined;
    const canShowForm = !loading && !loadError;
    function goHome() {
        router.dismissTo('/home');
    }
    function cancel() {
        if (router.canGoBack()) {
            router.back();
        } else {
            goHome();
        }
    }
    async function handleSave(input) {
        const saved = await saveRecipe(input, id);
        if (isEditing && router.canGoBack()) {
            router.back();
            return;
        }
        router.replace({ pathname: '/details', params: { id: saved.id } });
    }
    return (
        <AppScreen>
            {!saving && <TextAction title="←  Cancel" onPress={cancel} />}
            <Heading large>{isEditing ? 'Edit recipe' : 'Add a recipe'}</Heading>
            <LibraryStatus />
            {canShowForm && isEditing && !recipe && (
                <EmptyState
                    title="Recipe not found"
                    message="This recipe is no longer available to edit."
                    action="Back to Recipes"
                    onAction={goHome}
                />
            )}
            {canShowForm && (!isEditing || recipe) && (
                <RecipeForm key={params.id || 'new'} recipe={recipe} saving={saving} onSave={handleSave} />
            )}
        </AppScreen>
    );
}
