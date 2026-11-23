import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import { ActivityIndicator, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RecipeProvider } from '../context/RecipeContext';
import { colors } from '../theme';
export default function RootLayout() {
    const [loaded, error] = useFonts({
        DMSans: require('../../assets/fonts/DMSans-Regular.ttf'),
        DMSansMedium: require('../../assets/fonts/DMSans-Medium.ttf'),
        DMSansBold: require('../../assets/fonts/DMSans-Bold.ttf'),
    });
    if (!loaded && !error)
        return <View style={{ flex: 1, backgroundColor: colors.cream, justifyContent: 'center', alignItems: 'center' }}><ActivityIndicator accessibilityLabel="Loading fonts" color={colors.olive}/></View>;
    if (error)
        return <View style={{ flex: 1, padding: 32, justifyContent: 'center' }}><Text>Unable to load the bundled fonts. Please restart DishBook.</Text></View>;
    return (<SafeAreaProvider>
      <RecipeProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.cream } }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="login" />
        <Stack.Screen name="home" />
        <Stack.Screen name="details" />
        <Stack.Screen name="recipe-form" />
        <Stack.Screen name="profile" />
      </Stack>
      </RecipeProvider>
    </SafeAreaProvider>);
}
