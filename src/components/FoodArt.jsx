import { Image, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';

const photos = {
    wrap: require('../../assets/food/wrap.png'),
    salad: require('../../assets/food/salad.png'),
    pancakes: require('../../assets/food/pancakes.png'),
    pasta: require('../../assets/food/pasta.png'),
    cake: require('../../assets/food/cake.png'),
    hummus: require('../../assets/food/hummus.png'),
};

export function FoodArt({ kind = 'none', height, label }) {
    const custom = kind.startsWith('data:image/');
    const source = custom ? { uri: kind } : photos[kind];
    if (!source) return null;
    return (
        <View style={[s.canvas, height ? { height } : { aspectRatio: 1.5 }]}>
            <Image
                source={source}
                accessibilityLabel={label || (custom ? 'Your dish' : kind)}
                resizeMode="contain"
                style={{ width: '100%', height: '100%' }}
            />
        </View>
    );
}

export function DishPlaceholder() {
    return (
        <View style={s.empty}>
            <Ionicons name="restaurant-outline" size={28} color={colors.olive} />
        </View>
    );
}

const s = StyleSheet.create({
    canvas: { backgroundColor: '#F1EDE5', borderRadius: 18, overflow: 'hidden', width: '100%' },
    empty: { backgroundColor: colors.sage, padding: 16, borderRadius: 16, alignSelf: 'flex-start' },
});
