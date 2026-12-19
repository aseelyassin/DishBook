import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { categories } from '../types/recipe';
import { recipeFormSchema } from '../schemas/recipeSchema';
import { colors, fonts } from '../theme';
import { Feedback } from './UI';
import AppButton from './AppButton';
import AppTextInput from './AppTextInput';
import { FoodArt } from './FoodArt';
function Selection({ label, options, value, onChange }) {
    return (
        <View style={{ gap: 10 }}>
            <Text style={s.label}>{label}</Text>
            <View style={s.options}>
                {options.map((option) => (
                    <Pressable
                        accessibilityRole="button"
                        accessibilityState={{ selected: value === option }}
                        key={option}
                        onPress={() => onChange(option)}
                        style={[
                            s.option,
                            value === option && {
                                backgroundColor: colors.olive,
                                borderColor: colors.olive,
                            },
                        ]}
                    >
                        <Text style={[s.optionText, value === option && { color: colors.white }]}>
                            {option}
                        </Text>
                    </Pressable>
                ))}
            </View>
        </View>
    );
}
export function RecipeForm({ recipe, saving, onSave }) {
    const [name, setName] = useState(recipe?.name ?? '');
    const [category, setCategory] = useState(recipe?.category ?? 'Breakfast');
    const [minutes, setMinutes] = useState(recipe ? String(recipe.minutes) : '');
    const [servings, setServings] = useState(String(recipe?.servings ?? 2));
    const [description, setDescription] = useState(recipe?.description ?? '');
    const [illustration, setIllustration] = useState(recipe?.illustration ?? 'pancakes');
    const [difficulty, setDifficulty] = useState(recipe?.difficulty ?? 'Easy');
    const [ingredients, setIngredients] = useState(recipe?.ingredients.join('\n') ?? '');
    const [instructions, setInstructions] = useState(recipe?.instructions.join('\n') ?? '');
    const [notes, setNotes] = useState(recipe?.notes ?? '');
    const [errors, setErrors] = useState({});
    const [saveError, setSaveError] = useState('');
    async function handleSave() {
        if (saving) return;
        setErrors({});
        setSaveError('');
        const result = recipeFormSchema.safeParse({
            name,
            category,
            minutes,
            servings,
            illustration,
            description,
            difficulty,
            ingredients,
            instructions,
            notes,
        });
        if (!result.success) {
            setErrors(result.error.flatten().fieldErrors);
            setSaveError('Check the highlighted fields before saving.');
            return;
        }
        try {
            await onSave(result.data);
        } catch (error) {
            setSaveError(error.message);
        }
    }
    const saveLabel = recipe ? 'Save Changes' : 'Save Recipe';
    return (
        <View style={s.form}>
            <AppTextInput
                label="Recipe name"
                placeholder="A name worth remembering"
                value={name}
                onChangeText={setName}
                error={errors.name?.[0]}
                maxLength={100}
            />
            <View style={{ gap: 8 }}>
                <Text style={s.label}>Choose a cover</Text>
                <View style={s.options}>
                    {['pancakes', 'wrap', 'salad', 'pasta', 'cake', 'hummus'].map((photo) => (
                        <Pressable
                            key={photo}
                            accessibilityRole="button"
                            accessibilityLabel={photo + ' cover'}
                            accessibilityState={{ selected: illustration === photo }}
                            onPress={() => setIllustration(photo)}
                            style={[s.cover, illustration === photo && { borderColor: colors.olive }]}
                        >
                            <FoodArt kind={photo} height={66} />
                        </Pressable>
                    ))}
                </View>
            </View>
            <Selection label="Category" options={categories} value={category} onChange={setCategory} />
            <View style={{ flexDirection: 'row', gap: 14 }}>
                <View style={{ flex: 1 }}>
                    <AppTextInput
                        label="Time (minutes)"
                        placeholder="e.g. 20"
                        value={minutes}
                        onChangeText={setMinutes}
                        error={errors.minutes?.[0]}
                        keyboardType="number-pad"
                    />
                </View>
                <View style={{ flex: 1 }}>
                    <AppTextInput
                        label="Servings"
                        value={servings}
                        onChangeText={setServings}
                        error={errors.servings?.[0]}
                        keyboardType="number-pad"
                    />
                </View>
            </View>
            <Selection
                label="Difficulty"
                options={['Easy', 'Medium', 'Hard']}
                value={difficulty}
                onChange={setDifficulty}
            />
            <AppTextInput
                label="Description (optional)"
                placeholder="A short introduction"
                value={description}
                onChangeText={setDescription}
                maxLength={200}
            />
            <AppTextInput
                label="Ingredients · one per line"
                placeholder={'1 cup flour\n1 egg\n¾ cup milk'}
                multiline
                value={ingredients}
                onChangeText={setIngredients}
                error={errors.ingredients?.[0]}
            />
            <AppTextInput
                label="Cooking instructions · one step per line"
                placeholder={'Mix the ingredients.\nCook until golden.\nServe warm.'}
                multiline
                value={instructions}
                onChangeText={setInstructions}
                error={errors.instructions?.[0]}
            />
            <AppTextInput
                label="Personal notes (optional)"
                placeholder="Your little kitchen secrets…"
                multiline
                value={notes}
                onChangeText={setNotes}
            />
            {saveError !== '' && <Feedback message={saveError} error />}
            <AppButton text={saving ? 'Saving…' : saveLabel} onPress={handleSave} disabled={saving} />
        </View>
    );
}
const s = StyleSheet.create({
    cover: {
        width: '30%',
        flexGrow: 1,
        padding: 2,
        borderWidth: 3,
        borderColor: 'transparent',
        borderRadius: 25,
    },
    form: { gap: 22 },
    label: { fontFamily: fonts.bold, fontSize: 14, color: colors.olive },
    options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    option: {
        minHeight: 44,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 24,
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    optionText: { fontFamily: fonts.medium, fontSize: 14, color: colors.olive },
});
