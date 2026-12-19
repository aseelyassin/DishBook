import { router } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Text, Pressable, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Body, EmptyState, Feedback, Heading, TextAction } from '../components/UI';
import AppScreen from '../components/AppScreen';
import AppTextInput from '../components/AppTextInput';
import { CategoryFilter } from '../components/CategoryFilter';
import { RecipeCard } from '../components/RecipeCard';
import { LibraryStatus } from '../components/LibraryStatus';
import { Logo } from '../components/Logo';
import BottomBar from '../components/BottomBar';
import { useRecipes } from '../context/RecipeContext';
import { filterRecipes } from '../utils/filterRecipes';
import { colors, fonts } from '../theme';

export default function HomeScreen() {
    const {
        recipes,
        feed,
        following,
        section,
        setSection,
        loading,
        loadError,
        notice,
        setNotice,
        getRecipe,
        reload,
    } = useRecipes();
    const [mode, setMode] = useState('Latest');
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState('All');
    const [search, setSearch] = useState(false);
    const [opening, setOpening] = useState(null);
    const [error, setError] = useState('');
    const community = section === 'Feed';
    let items = community ? feed : recipes;
    if (community && mode === 'Following') {
        items = feed.filter((recipe) => following.some((cook) => cook.id === recipe.userId));
    }
    if (community && mode === 'Top this week') {
        items = feed
            .filter((recipe) => recipe.weeklySaves > 0)
            .sort((a, b) => b.weeklySaves - a.weeklySaves);
    }
    const visible = filterRecipes(items, query, category);

    async function openRecipe(id, shared) {
        if (opening) return;
        setError('');
        setNotice('');
        setOpening(id);
        try {
            if (!shared) await getRecipe(id);
            router.push({ pathname: '/details', params: { id, feed: shared ? 'yes' : 'no' } });
        } catch (err) {
            setError(err.message);
            if (err.status === 404) reload();
        } finally {
            setOpening(null);
        }
    }

    function clearFilters() {
        setQuery('');
        setCategory('All');
    }

    function changeSection(next) {
        clearFilters();
        setMode('Latest');
        setSection(next);
        setNotice('');
        setSearch(false);
        setError('');
        reload();
    }

    return (
        <AppScreen key={section} footer={<BottomBar section={section} onChange={changeSection} />}>
            <View style={s.row}>
                <Logo />
                <View style={s.row}>
                    <Pressable
                        style={s.icon}
                        accessibilityLabel="Refresh recipes"
                        accessibilityRole="button"
                        onPress={() => {
                            setError('');
                            reload();
                        }}
                    >
                        <Ionicons name="refresh" size={22} color={colors.olive} />
                    </Pressable>
                    {community && (
                        <Pressable
                            style={s.icon}
                            accessibilityLabel="Search and filter"
                            accessibilityRole="button"
                            onPress={() => {
                                clearFilters();
                                setSearch(!search);
                            }}
                        >
                            <Ionicons name={search ? 'close' : 'search'} size={23} color={colors.olive} />
                        </Pressable>
                    )}
                </View>
            </View>
            <Heading large>{community ? 'What’s cooking?' : 'My cookbook'}</Heading>
            {community && (
                <View style={s.modes}>
                    {['Latest', 'Following', 'Top this week'].map((item) => (
                        <Pressable
                            key={item}
                            accessibilityRole="button"
                            accessibilityState={{ selected: mode === item }}
                            style={[s.mode, mode === item && { borderColor: colors.terracotta }]}
                            onPress={() => {
                                setMode(item);
                                clearFilters();
                                setNotice('');
                            }}
                        >
                            <Text style={[s.label, mode === item && { color: colors.terracotta }]}>
                                {item}
                            </Text>
                        </Pressable>
                    ))}
                </View>
            )}
            {community && mode === 'Top this week' && (
                <Body>Most saved by other cooks over the past seven days.</Body>
            )}
            {community && mode === 'Following' && following.length > 0 && (
                <Body>Following {following.map((cook) => cook.name).join(', ')}</Body>
            )}
            {((community && search) || (!community && recipes.length > 0)) && (
                <>
                    <AppTextInput
                        label="Search recipes"
                        placeholder="Recipe name or ingredient"
                        value={query}
                        onChangeText={setQuery}
                        autoCorrect={false}
                    />
                    <CategoryFilter selected={category} onChange={setCategory} />
                </>
            )}
            {!!notice && (
                <View>
                    <Feedback message={notice} />
                    <TextAction title="Dismiss message" onPress={() => setNotice('')} />
                </View>
            )}
            {!!error && <Feedback message={error} error />}
            <LibraryStatus />
            {!loading && !loadError && (
                <>
                    {!community && !recipes.length && (
                        <EmptyState
                            title="Your first recipe"
                            message="Save a dish from the feed or use Add to write your own."
                            action="Browse the feed"
                            onAction={() => changeSection('Feed')}
                        />
                    )}
                    {community && !items.length && (
                        <EmptyState
                            title={mode === 'Following' ? 'Find cooks to follow' : 'No recipes yet'}
                            message={
                                mode === 'Following'
                                    ? 'Tap Follow on a recipe to see more from that cook.'
                                    : 'Shared recipes appear here as cooks post and save them.'
                            }
                            action="See latest recipes"
                            onAction={() => changeSection('Feed')}
                        />
                    )}
                    {items.length > 0 && !visible.length && (
                        <EmptyState
                            title="No recipes found"
                            message="Try a different ingredient or category."
                            action="Clear search & filters"
                            onAction={clearFilters}
                        />
                    )}
                    {visible.map((recipe) =>
                        opening === recipe.id ? (
                            <ActivityIndicator key={recipe.id} color={colors.olive} />
                        ) : (
                            <RecipeCard
                                key={recipe.id}
                                recipe={recipe}
                                onOpen={openRecipe}
                                community={community}
                            />
                        )
                    )}
                </>
            )}
        </AppScreen>
    );
}

const s = StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    icon: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
    modes: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderBottomWidth: 1,
        borderBottomColor: colors.beige,
    },
    mode: {
        minHeight: 42,
        justifyContent: 'center',
        paddingHorizontal: 4,
        borderBottomWidth: 3,
        borderColor: 'transparent',
    },
    label: { fontFamily: fonts.bold, fontSize: 14, color: colors.muted },
});
