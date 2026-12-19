import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, fonts } from '../theme';
export default function AppTextInput({ label, error, ...props }) {
    return (
        <View style={{ gap: 8 }}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
                {...props}
                accessibilityLabel={label}
                placeholderTextColor={colors.muted}
                style={[
                    styles.input,
                    props.multiline && { minHeight: 120, textAlignVertical: 'top' },
                    error && { borderColor: colors.error },
                    props.style,
                ]}
            />
            {error && (
                <Text accessibilityLiveRegion="polite" style={styles.error}>
                    {error}
                </Text>
            )}
        </View>
    );
}
const styles = StyleSheet.create({
    label: { fontFamily: fonts.bold, fontSize: 14, color: colors.olive },
    input: {
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 14,
        padding: 16,
        fontFamily: fonts.regular,
        fontSize: 16,
        color: colors.ink,
        minHeight: 54,
    },
    error: { fontFamily: fonts.regular, color: colors.error, fontSize: 14, lineHeight: 21 },
});
