import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Body, Feedback, Heading } from '../components/UI';
import { useAuth } from '../context/AuthContext';
import AppScreen from '../components/AppScreen';
import AppButton from '../components/AppButton';
import { FoodArt } from '../components/FoodArt';
import { Logo } from '../components/Logo';
export default function WelcomeScreen() {
    const { message } = useAuth();
    return (
        <AppScreen>
            <Logo large />
            <FoodArt kind="pancakes" />
            <Heading large>What’s cooking?</Heading>
            <Body>
                Discover dishes from other kitchens, save your favorites and share a recipe of your own.
            </Body>
            {message !== '' && <Feedback message={message} error />}
            <View style={styles.spacer} />
            <AppButton text="Log in" onPress={() => router.push('/login')} />
            <AppButton text="Create account" secondary onPress={() => router.push('/register')} />
        </AppScreen>
    );
}
const styles = StyleSheet.create({
    spacer: { flex: 1, minHeight: 8 },
});
