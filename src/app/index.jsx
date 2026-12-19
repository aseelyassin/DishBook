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
            <FoodArt kind="wrap" height={260} />
            <Heading large>A little book.{'\n'}A lot of flavor.</Heading>
            <Body>Save the dishes you love and find them again by name or ingredient.</Body>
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
