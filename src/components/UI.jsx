import { Pressable, StyleSheet, Text, View } from 'react-native';
import AppButton from './AppButton';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts } from '../theme';
export function TextAction({ title, onPress }) {
    return (
        <Pressable
            accessibilityRole="button"
            onPress={onPress}
            style={({ pressed }) => ({
                minHeight: 44,
                justifyContent: 'center',
                opacity: pressed ? 0.6 : 1,
            })}
        >
            <Text style={styles.link}>{title}</Text>
        </Pressable>
    );
}
export function Heading({ children, large = false }) {
    return (
        <Text
            accessibilityRole="header"
            style={[styles.heading, large && { fontSize: 38, lineHeight: 46 }]}
        >
            {children}
        </Text>
    );
}
export function Body({ children }) {
    return <Text style={styles.body}>{children}</Text>;
}
export function Eyebrow({ children }) {
    return <Text style={styles.eyebrow}>{children}</Text>;
}
export function Feedback({ message, error = false }) {
    return (
        <View
            accessibilityLiveRegion="polite"
            style={[styles.feedback, error && { backgroundColor: '#F8E9E4' }]}
        >
            <Ionicons
                name={error ? 'alert-circle-outline' : 'checkmark-circle-outline'}
                size={22}
                color={error ? colors.error : colors.olive}
            />
            <Text style={[styles.feedbackText, error && { color: colors.error }]}>{message}</Text>
        </View>
    );
}
export function EmptyState({ title, message, action, onAction }) {
    return (
        <View style={styles.empty}>
            <Ionicons name="restaurant-outline" size={42} color={colors.olive} />
            <Heading>{title}</Heading>
            <Body>{message}</Body>
            <AppButton text={action} onPress={onAction} secondary />
        </View>
    );
}
export const styles = StyleSheet.create({
    heading: { fontFamily: fonts.bold, fontSize: 28, lineHeight: 35, color: colors.olive },
    body: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 25, color: colors.muted },
    eyebrow: { fontFamily: fonts.bold, fontSize: 11, letterSpacing: 1.7, color: colors.terracotta },
    link: { fontFamily: fonts.bold, fontSize: 14, color: colors.olive },
    feedback: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.sage,
        padding: 14,
        borderRadius: 14,
        gap: 10,
    },
    feedbackText: { flex: 1, fontFamily: fonts.medium, fontSize: 14, lineHeight: 21, color: colors.olive },
    empty: { paddingVertical: 28, gap: 16 },
});
