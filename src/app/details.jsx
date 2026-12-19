import { router, useLocalSearchParams } from 'expo-router';
import SaveButton from '../components/SaveButton';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { FoodArt } from '../components/FoodArt';
import { Body, EmptyState, Eyebrow, Feedback, Heading, TextAction } from '../components/UI';
import AppScreen from '../components/AppScreen';
import AppButton from '../components/AppButton';
import { LibraryStatus } from '../components/LibraryStatus';
import { DeleteConfirmation } from '../components/DeleteConfirmation';
import { useRecipes } from '../context/RecipeContext';
import { colors, fonts } from '../theme';
export default function RecipeDetailsScreen() {
    const params = useLocalSearchParams();
    const id = Number(params.id);
    const { recipes, feed, section, loading, loadError, saving, deleteRecipe, notice, setNotice } =
        useRecipes();
    const [confirm, setConfirm] = useState(false);
    const [deleteError, setDeleteError] = useState('');
    const community = params.feed === 'yes';
    const recipe = (community ? feed : recipes).find((item) => item.id === id);
    function goHome() {
        router.dismissTo('/home');
    }
    function openEditForm() {
        router.push({ pathname: '/recipe-form', params: { id } });
    }
    function askToDelete() {
        setDeleteError('');
        setConfirm(true);
    }
    function cancelDelete() {
        setConfirm(false);
        setNotice('Deletion cancelled. Your recipe is still here.');
    }
    async function handleDelete() {
        setDeleteError('');
        try {
            await deleteRecipe(id);
            setConfirm(false);
            goHome();
        } catch (error) {
            setDeleteError(error.message);
        }
    }
    return (
        <AppScreen>
            <TextAction title={section === 'Feed' ? '←  Feed' : '←  My recipes'} onPress={goHome} />
            <LibraryStatus />
            {!loading &&
                !loadError &&
                (recipe ? (
                    <>
                        {notice ? (
                            <View>
                                <Feedback message={notice} />
                                <TextAction title="Dismiss message" onPress={() => setNotice('')} />
                            </View>
                        ) : null}
                        <FoodArt kind={recipe.illustration} label={recipe.name} />
                        <Eyebrow>{recipe.category.toUpperCase()}</Eyebrow>
                        <Heading large>{recipe.name}</Heading>
                        {community ? (
                            <Body>By {recipe.user.name}</Body>
                        ) : (
                            <Body>{recipe.shared ? 'Shared with the feed' : 'Private recipe'}</Body>
                        )}
                        <Text style={s.meta}>
                            {recipe.minutes} min / {recipe.difficulty} / {recipe.servings}{' '}
                            {recipe.servings === 1 ? 'serving' : 'servings'}
                        </Text>
                        {community && <SaveButton recipe={recipe} />}
                        {!!recipe.description && <Body>{recipe.description}</Body>}
                        <View style={s.section}>
                            <Heading>Ingredients</Heading>
                            {recipe.ingredients.map((ingredient, i) => (
                                <View key={i} style={s.row}>
                                    <Text style={s.dot}>•</Text>
                                    <Text style={s.copy}>{ingredient}</Text>
                                </View>
                            ))}
                        </View>
                        <View style={s.section}>
                            <Heading>Let’s make it</Heading>
                            {recipe.instructions.map((instruction, i) => (
                                <View key={i} style={s.row}>
                                    <Text style={s.number}>{String(i + 1).padStart(2, '0')}</Text>
                                    <Text style={s.copy}>{instruction}</Text>
                                </View>
                            ))}
                        </View>
                        {recipe.notes ? (
                            <View style={s.note}>
                                <Eyebrow>A NOTE FROM YOUR KITCHEN</Eyebrow>
                                <Body>{recipe.notes}</Body>
                            </View>
                        ) : null}
                        {!community && (
                            <>
                                <AppButton text="Edit Recipe" onPress={openEditForm} />
                                <AppButton text="Delete Recipe" onPress={askToDelete} secondary />
                                <DeleteConfirmation
                                    visible={confirm}
                                    saving={saving}
                                    error={deleteError}
                                    onCancel={cancelDelete}
                                    onDelete={handleDelete}
                                />
                            </>
                        )}
                    </>
                ) : (
                    <EmptyState
                        title="Recipe not found"
                        message="This recipe is no longer in your cookbook."
                        action="Back to Recipes"
                        onAction={goHome}
                    />
                ))}
        </AppScreen>
    );
}
const s = StyleSheet.create({
    meta: { fontFamily: fonts.medium, color: colors.muted, fontSize: 14 },
    section: { gap: 16, marginTop: 8 },
    row: { flexDirection: 'row', gap: 14, alignItems: 'flex-start' },
    dot: { color: colors.terracotta, fontSize: 22, lineHeight: 25 },
    copy: { flex: 1, fontFamily: fonts.regular, color: colors.ink, fontSize: 16, lineHeight: 26 },
    number: {
        fontFamily: fonts.bold,
        color: colors.terracotta,
        fontSize: 17,
        lineHeight: 26,
        minWidth: 26,
    },
    note: { borderRadius: 18, padding: 20, gap: 12, backgroundColor: colors.sage },
});
