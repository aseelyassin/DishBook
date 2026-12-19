import { useState } from 'react';
import { Pressable, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRecipes } from '../context/RecipeContext';
import { colors, fonts } from '../theme';
import { Feedback } from './UI';

export default function SaveButton({ recipe }) {
    const { recipes, saveCopy } = useRecipes();
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const saved = recipes.some((item) => item.sourceId === recipe.id);

    async function save() {
        setBusy(true);
        setError('');
        try {
            await saveCopy(recipe.id);
        } catch (err) {
            setError(err.message);
        } finally {
            setBusy(false);
        }
    }

    return (
        <>
            <Pressable
                accessibilityLabel={saved ? 'Saved in cookbook' : 'Save to cookbook'}
                accessibilityRole="button"
                disabled={saved || busy}
                onPress={save}
                style={{
                    flexDirection: 'row',
                    gap: 8,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: saved ? colors.sage : colors.olive,
                    padding: 13,
                    borderRadius: 15,
                }}
            >
                <Ionicons
                    name={saved ? 'checkmark-circle' : 'bookmark-outline'}
                    size={19}
                    color={saved ? colors.olive : colors.white}
                />
                <Text
                    style={{
                        fontFamily: fonts.bold,
                        fontSize: 15,
                        color: saved ? colors.olive : colors.white,
                    }}
                >
                    {saved ? 'Saved in cookbook' : busy ? 'Saving…' : 'Save to cookbook'}
                </Text>
            </Pressable>
            {!!error && <Feedback message={error} error />}
        </>
    );
}
