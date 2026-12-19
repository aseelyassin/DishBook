import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, fonts } from '../theme';
export default function AppButton({
    text,
    onPress,
    secondary = false,
    destructive = false,
    disabled = false,
}) {
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled }}
            disabled={disabled}
            onPress={onPress}
            style={({ pressed }) => [
                styles.button,
                secondary && styles.secondary,
                destructive && styles.destructive,
                pressed && styles.pressed,
                disabled && styles.disabled,
            ]}
        >
            <Text style={[styles.buttonText, secondary && styles.secondaryText]}>{text}</Text>
        </Pressable>
    );
}
const styles = StyleSheet.create({
    button: {
        minHeight: 54,
        padding: 16,
        borderRadius: 16,
        backgroundColor: colors.olive,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: { fontFamily: fonts.bold, fontSize: 16, color: colors.white },
    secondary: { backgroundColor: colors.sage },
    secondaryText: { color: colors.olive },
    destructive: { backgroundColor: colors.error },
    pressed: { opacity: 0.75 },
    disabled: { opacity: 0.5 },
});
