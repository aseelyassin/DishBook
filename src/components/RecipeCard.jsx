import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts } from '../theme';
import { FoodArt } from './FoodArt';
export function RecipeCard({ recipe, onOpen }) {
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Open ${recipe.name}, ${recipe.minutes} minutes, ${recipe.difficulty}`}
            onPress={() => onOpen(recipe.id)}
            style={({ pressed }) => [s.card, { opacity: pressed ? 0.8 : 1 }]}
        >
            <FoodArt kind={recipe.illustration} height={170} />
            <View style={s.content}>
                <Text style={s.category}>{recipe.category.toUpperCase()}</Text>
                <Text style={s.name}>{recipe.name}</Text>
                <View style={s.row}>
                    <Text style={s.meta}>
                        {recipe.minutes} min · {recipe.difficulty}
                    </Text>
                    <Ionicons name="arrow-forward" size={20} color={colors.olive} />
                </View>
            </View>
        </Pressable>
    );
}
const s = StyleSheet.create({
    card: {
        padding: 12,
        gap: 12,
        backgroundColor: colors.white,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: '#EEE9E0',
    },
    content: { paddingHorizontal: 6, paddingBottom: 6, gap: 8 },
    category: { color: colors.terracotta, fontFamily: fonts.bold, fontSize: 11, letterSpacing: 1.2 },
    name: { color: colors.olive, fontFamily: fonts.bold, fontSize: 22, lineHeight: 29 },
    meta: { color: colors.muted, fontFamily: fonts.regular, fontSize: 14 },
    row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});
