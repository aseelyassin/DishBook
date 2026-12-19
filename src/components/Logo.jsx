import { StyleSheet, Text, View } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import { colors, fonts } from '../theme';
export function LogoMark({ size = 42 }) {
    return (
        <Svg width={size} height={size} viewBox="0 0 64 64">
            <Rect width="64" height="64" rx="19" fill={colors.olive} />
            <Path
                d="M14 23C20 20 26 20 32 24C38 20 44 20 50 23V47C44 44 38 44 32 48C26 44 20 44 14 47V23Z"
                stroke="#FAF7F2"
                strokeWidth="2.8"
                strokeLinejoin="round"
                fill="none"
            />
            <Path
                d="M32 25V47M20 29C23 28 25 29 27 30M20 35C23 34 25 35 27 36M37 35C40 34 43 34 45 35"
                stroke="#FAF7F2"
                strokeWidth="2.5"
                strokeLinecap="round"
            />
            <Path d="M35 20C35 11 42 9 49 11C49 19 43 24 35 20Z" fill="#E1A17C" />
            <Path d="M34 25L43 16" stroke="#E1A17C" strokeWidth="2.5" strokeLinecap="round" />
        </Svg>
    );
}
export function Logo({ large = false }) {
    return (
        <View accessible accessibilityLabel="DishBook" style={styles.row}>
            <LogoMark size={large ? 50 : 38} />
            <Text style={[styles.wordmark, large && { fontSize: 29 }]}>
                DishBook<Text style={{ color: colors.terracotta }}>.</Text>
            </Text>
        </View>
    );
}
const styles = StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    wordmark: { fontFamily: fonts.bold, color: colors.olive, fontSize: 23, letterSpacing: -0.8 },
});
