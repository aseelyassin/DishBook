import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Body, Eyebrow, Heading, TextAction } from '../components/UI';
import AppScreen from '../components/AppScreen';
import AppButton from '../components/AppButton';
import { LibraryStatus } from '../components/LibraryStatus';
import { useRecipes } from '../context/RecipeContext';
import { useAuth } from '../context/AuthContext';
import { categories } from '../types/recipe';
import { colors, fonts } from '../theme';
export default function ProfileScreen() {
    const { recipes, section, loading, loadError, following } = useRecipes();
    const { user, logout } = useAuth();
    return (
        <AppScreen>
            <TextAction title={'←  ' + section} onPress={() => router.dismissTo('/home')} />
            <Heading large>Your kitchen,{'\n'}at a glance.</Heading>
            <View style={{ gap: 8 }}>
                <Eyebrow>YOUR PERSONAL COOKBOOK</Eyebrow>
                <Heading>{user?.name}</Heading>
                <Body>{user?.email}</Body>
            </View>
            <LibraryStatus />
            {!loading && !loadError && (
                <>
                    <View style={s.summary}>
                        <Text style={s.count}>{recipes.length}</Text>
                        <Body>{recipes.length === 1 ? 'recipe' : 'recipes'} in your collection</Body>
                        <Body>
                            {recipes.filter((recipe) => recipe.shared).length} shared · {following.length}{' '}
                            following
                        </Body>
                    </View>
                    <Heading>By category</Heading>
                    {categories.map((category) => {
                        const count = recipes.filter((recipe) => recipe.category === category).length;
                        return (
                            <View key={category} style={s.row}>
                                <Text style={s.label}>{category}</Text>
                                <Text style={s.amount}>{count}</Text>
                            </View>
                        );
                    })}
                </>
            )}
            <AppButton text="Log out" secondary onPress={() => logout()} />
        </AppScreen>
    );
}
const s = StyleSheet.create({
    summary: { padding: 24, borderRadius: 22, backgroundColor: colors.sage, gap: 4 },
    count: { color: colors.olive, fontFamily: fonts.bold, fontSize: 56 },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderColor: colors.beige,
        paddingBottom: 14,
    },
    label: { fontFamily: fonts.regular, color: colors.ink, fontSize: 16 },
    amount: { fontFamily: fonts.bold, color: colors.olive, fontSize: 16 },
});
