import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Keyboard, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { api } from '../utils/api';
import { loginSchema, registerSchema } from '../schemas/accountSchema';
import { Body, Feedback, Heading, TextAction } from './UI';
import { Logo } from './Logo';
import AppScreen from './AppScreen';
import AppTextInput from './AppTextInput';
import AppButton from './AppButton';

export default function AccountForm({ registering = false }) {
    const { login } = useAuth();
    const { created } = useLocalSearchParams();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [visible, setVisible] = useState(false);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    async function submit() {
        if (busy) return;
        Keyboard.dismiss();
        const schema = registering ? registerSchema : loginSchema;
        const result = schema.safeParse({ name, email, password });
        if (!result.success) {
            setError(result.error.issues[0].message);
            return;
        }

        setError('');
        setBusy(true);
        try {
            if (registering) {
                await api('/users', 'POST', result.data);
                router.replace({ pathname: '/login', params: { created: 'yes' } });
            } else {
                await login(result.data.email, result.data.password);
            }
        } catch (err) {
            setError(err.message);
        } finally {
            setBusy(false);
        }
    }

    return (
        <AppScreen>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Logo />
                {!busy && <TextAction title="←  Welcome" onPress={() => router.dismissTo('/')} />}
            </View>
            <View style={{ gap: 8 }}>
                <Heading large>{registering ? 'Start your cookbook.' : 'Welcome back.'}</Heading>
                <Body>
                    {registering
                        ? 'Create a private space for your recipes.'
                        : 'Log in to open your cookbook.'}
                </Body>
            </View>
            {created && !error && <Feedback message="Account created. Log in with your new details." />}
            {registering && (
                <AppTextInput
                    label="Name"
                    placeholder="Your name"
                    value={name}
                    onChangeText={setName}
                    autoComplete="name"
                    maxLength={100}
                />
            )}
            <AppTextInput
                label="Email"
                placeholder="you@example.com"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
            />
            <AppTextInput
                label="Password"
                placeholder="At least 8 characters"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!visible}
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete={registering ? 'new-password' : 'current-password'}
                onSubmitEditing={submit}
            />
            <TextAction
                title={visible ? 'Hide password' : 'Show password'}
                onPress={() => setVisible(!visible)}
            />
            {error !== '' && <Feedback message={error} error />}
            <AppButton
                text={busy ? 'Please wait…' : registering ? 'Create account' : 'Log in'}
                onPress={submit}
                disabled={busy}
            />
            {!busy && (
                <TextAction
                    title={registering ? 'Already a member? Log in' : 'New here? Create an account'}
                    onPress={() => router.replace(registering ? '/login' : '/register')}
                />
            )}
        </AppScreen>
    );
}
