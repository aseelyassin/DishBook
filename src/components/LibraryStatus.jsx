import { ActivityIndicator, View } from 'react-native';
import { useRecipes } from '../context/RecipeContext';
import { colors } from '../theme';
import { Body, Feedback } from './UI';
import AppButton from './AppButton';
export function LibraryStatus() {
    const { loading, loadError, reload } = useRecipes();
    if (loading)
        return (
            <View style={{ paddingVertical: 32, gap: 16 }}>
                <ActivityIndicator color={colors.olive} accessibilityLabel="Loading saved recipes" />
                <Body>Opening your cookbook…</Body>
            </View>
        );
    if (loadError)
        return (
            <View style={{ gap: 16 }}>
                <Feedback message={loadError} error />
                <AppButton
                    text="Try again"
                    onPress={() => {
                        void reload();
                    }}
                />
            </View>
        );
    return null;
}
