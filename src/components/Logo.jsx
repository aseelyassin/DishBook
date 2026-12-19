import { Image, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';

export function Logo({ large = false }) {
    const size = large ? 58 : 42;
    return (
        <View accessible accessibilityLabel="DishBook" style={styles.row}>
            <Image
                source={require('../../assets/icon.png')}
                style={{ width: size, height: size, borderRadius: size / 4 }}
            />
            <Text style={[styles.wordmark, large && styles.large]}>
                Dish<Text style={{ color: colors.terracotta }}>Book</Text>
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    wordmark: { fontFamily: fonts.bold, color: '#203F32', fontSize: 25, letterSpacing: -1.1 },
    large: { fontSize: 34, letterSpacing: -1.5 },
});
