import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import { ActivityIndicator, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { RecipeProvider } from '../context/RecipeContext';
import { colors } from '../theme';

function Navigation() {
    const { user } = useAuth();
    return (
        <RecipeProvider key={user?.id || 'guest'}>
            <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.cream } }}>
                <Stack.Protected guard={!user}>
                    <Stack.Screen name="index" />
                    <Stack.Screen name="login" />
                    <Stack.Screen name="register" />
                </Stack.Protected>
                <Stack.Protected guard={!!user}>
                    <Stack.Screen name="home" />
                    <Stack.Screen name="details" />
                    <Stack.Screen name="recipe-form" />
                    <Stack.Screen name="profile" />
                </Stack.Protected>
            </Stack>
        </RecipeProvider>
    );
}

export default function RootLayout() {
    const [loaded, error] = useFonts({
        DMSans: require('../../assets/fonts/DMSans-Regular.ttf'),
        DMSansMedium: require('../../assets/fonts/DMSans-Medium.ttf'),
        DMSansBold: require('../../assets/fonts/DMSans-Bold.ttf'),
    });
    if (!loaded && !error)
        return (
            <View style={{ flex: 1, justifyContent: 'center' }}>
                <ActivityIndicator color={colors.olive} />
            </View>
        );
    if (error) return <Text>Unable to load the fonts. Please restart DishBook.</Text>;

    return (
        <SafeAreaProvider>
            <StatusBar style="dark" />
            <AuthProvider>
                <Navigation />
            </AuthProvider>
        </SafeAreaProvider>
    );
}
