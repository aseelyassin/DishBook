import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { categories } from '../types/recipe';
import { recipeFormSchema } from '../schemas/recipeSchema';
import { colors, fonts } from '../theme';
import { Feedback } from './UI';
import AppButton from './AppButton';
import AppTextInput from './AppTextInput';
function Selection({ label, options, value, onChange }) {
    return <View style={{ gap: 10 }}><Text style={s.label}>{label}</Text><View style={s.options}>
    {options.map(option => <Pressable accessibilityRole="button" accessibilityState={{ selected: value === option }} key={option} onPress={() => onChange(option)} style={[s.option, value === option && { backgroundColor: colors.olive, borderColor: colors.olive }]}><Text style={[s.optionText, value === option && { color: colors.white }]}>{option}</Text></Pressable>)}
  </View></View>;
}
export function RecipeForm({ recipe, saving, onSave }) {
    const [name, setName] = useState(recipe?.name ?? '');
    const [category, setCategory] = useState(recipe?.category ?? 'Breakfast');
    const [minutes, setMinutes] = useState(recipe ? String(recipe.minutes) : '');
    const [difficulty, setDifficulty] = useState(recipe?.difficulty ?? 'Easy');
    const [ingredients, setIngredients] = useState(recipe?.ingredients.join('\n') ?? '');
    const [instructions, setInstructions] = useState(recipe?.instructions.join('\n') ?? '');
    const [notes, setNotes] = useState(recipe?.notes ?? '');
    const [errors, setErrors] = useState({});
    const [saveError, setSaveError] = useState('');
    async function handleSave() {
        if (saving)
            return;
        setErrors({});
        setSaveError('');
        const result = recipeFormSchema.safeParse({
            name, category, minutes, difficulty, ingredients, instructions, notes,
        });
        if (!result.success) {
            setErrors(result.error.flatten().fieldErrors);
            setSaveError('Check the highlighted fields before saving.');
            return;
        }
        try {
            await onSave(result.data);
        }
        catch {
            setSaveError('Your recipe could not be saved. Your changes are still in this form. Please try again.');
        }
    }
    const saveLabel = recipe ? 'Save Changes' : 'Save Recipe';
    return (<View style={s.form}>
      <AppTextInput label="Recipe name" placeholder="A name worth remembering" value={name} onChangeText={setName} error={errors.name?.[0]} maxLength={100}/>
      <Selection label="Category" options={categories} value={category} onChange={setCategory}/>
      <AppTextInput label="Preparation time (minutes)" placeholder="e.g. 20" value={minutes} onChangeText={setMinutes} error={errors.minutes?.[0]} keyboardType="number-pad"/>
      <Selection label="Difficulty" options={['Easy', 'Medium', 'Hard']} value={difficulty} onChange={setDifficulty}/>
      <AppTextInput label="Ingredients · one per line" placeholder={'1 cup flour\n1 egg\n¾ cup milk'} multiline value={ingredients} onChangeText={setIngredients} error={errors.ingredients?.[0]}/>
      <AppTextInput label="Cooking instructions · one step per line" placeholder={'Mix the ingredients.\nCook until golden.\nServe warm.'} multiline value={instructions} onChangeText={setInstructions} error={errors.instructions?.[0]}/>
      <AppTextInput label="Personal notes (optional)" placeholder="Your little kitchen secrets…" multiline value={notes} onChangeText={setNotes}/>
      {saveError !== '' && <Feedback message={saveError} error/>}
      <AppButton text={saving ? 'Saving…' : saveLabel} onPress={handleSave} disabled={saving}/>
    </View>);
}
const s = StyleSheet.create({
    form: { gap: 22 },
    label: { fontFamily: fonts.bold, fontSize: 14, color: colors.olive },
    options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    option: { minHeight: 44, borderWidth: 1, borderColor: colors.border, borderRadius: 24, paddingHorizontal: 16, paddingVertical: 12 },
    optionText: { fontFamily: fonts.medium, fontSize: 14, color: colors.olive },
});
