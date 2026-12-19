import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { LogoMark } from './Logo';
const photos = {
    wrap: require('../../assets/food/wrap.png'),
    salad: require('../../assets/food/salad.png'),
    pancakes: require('../../assets/food/pancakes.png'),
    pasta: require('../../assets/food/pasta.png'),
    cake: require('../../assets/food/cake.png'),
    hummus: require('../../assets/food/hummus.png'),
};
// All six photographs are bundled with the app, including for offline use.
export function FoodArt({ kind = 'salad', height = 190 }) {
    const [failed, setFailed] = useState(false);
    return (
        <View style={[s.canvas, { height }]}>
            {failed ? (
                <LogoMark size={72} />
            ) : (
                <Image
                    source={photos[kind]}
                    accessibilityLabel={`${kind} recipe photograph`}
                    resizeMode="cover"
                    style={s.image}
                    onError={() => setFailed(true)}
                />
            )}
        </View>
    );
}
const s = StyleSheet.create({
    canvas: {
        backgroundColor: '#E9DED1',
        borderRadius: 20,
        overflow: 'hidden',
        alignItems: 'center',
        justifyContent: 'center',
    },
    image: { width: '100%', height: '100%' },
});
