import { useState } from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FoodArt, DishPlaceholder } from './FoodArt';
import { Feedback } from './UI';
import SaveButton from './SaveButton';
import { useRecipes } from '../context/RecipeContext';
import { useAuth } from '../context/AuthContext';
import { colors, fonts } from '../theme';

export function RecipeCard({ recipe, onOpen, community }) {
    const { user } = useAuth();
    const { following, toggleFollow } = useRecipes();
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const own = recipe.userId === user?.id;
    const followed = following.some((item) => item.id === recipe.userId);

    async function follow() {
        setBusy(true);
        setError('');
        try {
            await toggleFollow(recipe.userId);
        } catch (err) {
            setError(err.message);
        } finally {
            setBusy(false);
        }
    }

    return (
        <View style={s.card}>
            {community && (
                <View style={s.byline}>
                    <View style={s.avatar}>
                        <Text style={s.author}>{recipe.user.name[0].toUpperCase()}</Text>
                    </View>
                    <Text style={[s.author, { flex: 1 }]} numberOfLines={1}>
                        {own ? 'You' : recipe.user.name}
                    </Text>
                    {!own && (
                        <Pressable
                            accessibilityRole="button"
                            onPress={follow}
                            disabled={busy}
                            style={s.follow}
                        >
                            <Text style={s.followText}>
                                {busy ? 'Please wait…' : followed ? 'Following ✓' : '+ Follow'}
                            </Text>
                        </Pressable>
                    )}
                </View>
            )}
            {!!error && <Feedback message={error} error />}
            <Pressable
                accessibilityRole="button"
                accessibilityLabel={'Open ' + recipe.name}
                onPress={() => onOpen(recipe.id, community && !own)}
            >
                {recipe.illustration === 'none' ? (
                    <DishPlaceholder />
                ) : (
                    <FoodArt kind={recipe.illustration} label={recipe.name} />
                )}
                <View style={s.content}>
                    <Text style={s.category}>
                        {recipe.category.toUpperCase()}
                        {!community ? (recipe.shared ? '   /   SHARED' : '   /   PRIVATE') : ''}
                    </Text>
                    <Text style={s.name}>{recipe.name}</Text>
                    <View style={s.meta}>
                        <Ionicons name="time-outline" size={17} color={colors.muted} />
                        <Text style={s.info}>
                            {recipe.minutes} min · {recipe.difficulty} · Serves {recipe.servings}
                        </Text>
                        <Ionicons name="arrow-forward" size={20} color={colors.olive} />
                    </View>
                    {community && recipe.weeklySaves > 0 && (
                        <Text style={s.followText}>
                            {recipe.weeklySaves} {recipe.weeklySaves === 1 ? 'save' : 'saves'} this week
                        </Text>
                    )}
                </View>
            </Pressable>
            {community && !own && <SaveButton recipe={recipe} />}
        </View>
    );
}
const s = StyleSheet.create({
    card: {
        padding: 12,
        gap: 12,
        backgroundColor: colors.white,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: '#EAE5DB',
    },
    byline: { flexDirection: 'row', gap: 10, alignItems: 'center', paddingHorizontal: 3 },
    avatar: {
        height: 34,
        width: 34,
        backgroundColor: colors.sage,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
    },
    author: { fontFamily: fonts.bold, fontSize: 14, color: colors.olive },
    follow: { minHeight: 42, justifyContent: 'center', paddingHorizontal: 6 },
    followText: { fontFamily: fonts.bold, fontSize: 13, color: colors.terracotta },
    content: { gap: 6, paddingHorizontal: 5, paddingTop: 14, paddingBottom: 4 },
    category: { fontFamily: fonts.bold, color: colors.terracotta, fontSize: 11, letterSpacing: 1.4 },
    name: { fontFamily: fonts.bold, color: colors.olive, fontSize: 23, lineHeight: 29 },
    meta: { flexDirection: 'row', gap: 6, alignItems: 'center' },
    info: { flex: 1, fontSize: 14, fontFamily: fonts.medium, color: colors.muted },
});
