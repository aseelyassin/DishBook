import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme';
export default function AppScreen({ children, footer }) {
    return (
        <SafeAreaView style={styles.safe}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
                    {children}
                </ScrollView>
                {footer}
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.cream },
    content: {
        padding: 20,
        gap: 17,
        paddingBottom: 40,
        width: '100%',
        maxWidth: 560,
        alignSelf: 'center',
        flexGrow: 1,
    },
});
