import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Body, Feedback, Heading, TextAction } from '../components/UI';
import AppScreen from '../components/AppScreen';
import AppButton from '../components/AppButton';
import AppTextInput from '../components/AppTextInput';
import { Logo } from '../components/Logo';
import { z } from 'zod';
import { colors, fonts } from '../theme';
export default function LoginScreen() {
    const mockEmail = 'chef@dishbook.com';
    const mockPassword = 'Dish1234!';
    const loginSchema = z.object({
        email: z.email('Enter a valid email address.'),
        password: z.string().min(6, 'Use at least 6 characters for the password.'),
    });
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    function goBack() {
        if (router.canGoBack()) {
            router.back();
        }
        else {
            router.replace('/');
        }
    }
    function togglePassword() {
        setShowPassword(current => !current);
    }
    function handleLogin() {
        setError('');
        const result = loginSchema.safeParse({ email: email.trim(), password });
        if (!result.success) {
            setError(result.error.issues[0].message);
            return;
        }
        if (result.data.email !== mockEmail || result.data.password !== mockPassword) {
            setError('Incorrect email or password.');
            return;
        }
        router.replace('/home');
    }
    return (<AppScreen>
      <TextAction title="←  Welcome" onPress={goBack}/>
      <Logo large/>
      <Heading large>Good to have{'\n'}you back.</Heading>
      <Body>Your next favorite meal starts here.</Body>
      <AppTextInput label="Email" value={email} onChangeText={setEmail} placeholder="chef@dishbook.com" keyboardType="email-address" autoCapitalize="none" autoCorrect={false} autoComplete="email"/>
      <AppTextInput label="Password" value={password} onChangeText={setPassword} placeholder="Enter your password" secureTextEntry={!showPassword} autoCapitalize="none" autoCorrect={false} autoComplete="current-password" onSubmitEditing={handleLogin}/>
      <TextAction title={showPassword ? 'Hide password' : 'Show password'} onPress={togglePassword}/>
      {error !== '' && <Feedback message={error} error/>}
      <AppButton text="Log in  →" onPress={handleLogin}/>
      <View style={styles.demoBox}>
        <Text style={styles.demoTitle}>A little taste of DishBook</Text>
        <Text selectable style={styles.demoText}>
          Use the class demo account:{'\n'}{mockEmail}{'\n'}{mockPassword}
        </Text>
      </View>
    </AppScreen>);
}
const styles = StyleSheet.create({
    demoBox: { backgroundColor: colors.sage, borderRadius: 18, padding: 20, gap: 10 },
    demoTitle: { fontFamily: fonts.bold, color: colors.olive, fontSize: 16 },
    demoText: { fontFamily: fonts.regular, color: colors.olive, lineHeight: 24 },
});
