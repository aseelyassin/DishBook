import { router } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { Body, EmptyState, Eyebrow, Feedback, Heading, TextAction } from '../components/UI';
import AppScreen from '../components/AppScreen';
import AppButton from '../components/AppButton';
import AppTextInput from '../components/AppTextInput';
import { CategoryFilter } from '../components/CategoryFilter';
import { RecipeCard } from '../components/RecipeCard';
import { LibraryStatus } from '../components/LibraryStatus';
import { Logo } from '../components/Logo';
import { useRecipes } from '../context/RecipeContext';
import { filterRecipes } from '../utils/filterRecipes';
import { colors, fonts } from '../theme';
export default function HomeScreen() {
    const { recipes, loading, loadError, notice, setNotice } = useRecipes();
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState('All');
    const visibleRecipes = filterRecipes(recipes, query, category);
    function openRecipe(id) {
        router.push({ pathname: '/details', params: { id } });
    }
    function addRecipe() {
        router.push('/recipe-form');
    }
    function clearFilters() {
        setQuery('');
        setCategory('All');
    }
    return <AppScreen>
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}><Logo /><TextAction title="My profile  ↗" onPress={() => router.push('/profile')}/></View>
    <View style={{ gap: 8 }}><Eyebrow>Hello, Chef!</Eyebrow><Heading large>What’s cooking?</Heading><Body>Your recipes. A little inspiration, every day.</Body></View>
    {notice !== '' && (<View>
        <Feedback message={notice}/>
        <TextAction title="Dismiss message" onPress={() => setNotice('')}/>
      </View>)}
    <LibraryStatus />
    {!loading && !loadError && <>
      <AppTextInput label="Search your cookbook" placeholder="Recipes or ingredients…" value={query} onChangeText={setQuery} autoCorrect={false} returnKeyType="search"/>
      <CategoryFilter selected={category} onChange={setCategory}/>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}><Heading>My recipes</Heading><Text style={{ fontFamily: fonts.regular, color: colors.muted }}>{recipes.length} saved</Text></View>
      <AppButton text="+  Add Recipe" onPress={addRecipe}/>
      {recipes.length === 0 && (<EmptyState title="A fresh page." message="Your recipe book is empty. Add your first recipe to get started!" action="Add your first recipe" onAction={addRecipe}/>)}
      {recipes.length > 0 && visibleRecipes.length === 0 && (<EmptyState title="Nothing cooking here." message="No recipes found. Try another search or category." action="Clear search & filters" onAction={clearFilters}/>)}
      {visibleRecipes.map(recipe => (<RecipeCard key={recipe.id} recipe={recipe} onOpen={openRecipe}/>))}
    </>}
  </AppScreen>;
}
