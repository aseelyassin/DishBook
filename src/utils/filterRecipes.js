export function filterRecipes(recipes, query, category) {
    const search = query.trim().toLowerCase();
    return recipes.filter(recipe => {
        const matchesCategory = category === 'All' || recipe.category === category;
        const matchesSearch = recipe.name.toLowerCase().includes(search)
            || recipe.ingredients.some(ingredient => ingredient.toLowerCase().includes(search));
        return matchesCategory && matchesSearch;
    });
}
