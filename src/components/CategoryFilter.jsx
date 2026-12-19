import { Pressable, StyleSheet, Text, View } from 'react-native';
import { categories } from '../types/recipe';
import { colors, fonts } from '../theme';

export function CategoryFilter({ selected, onChange }) {
    return (
        <View style={s.filters}>
            {['All', ...categories].map((category) => (
                <Pressable
                    key={category}
                    accessibilityRole="button"
                    accessibilityState={{ selected: selected === category }}
                    onPress={() => onChange(category)}
                    style={[s.chip, selected === category && s.selected]}
                >
                    <Text style={[s.label, selected === category && { color: colors.white }]}>
                        {category}
                    </Text>
                </Pressable>
            ))}
        </View>
    );
}

const s = StyleSheet.create({
    filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    chip: {
        width: '30%',
        flexGrow: 1,
        minHeight: 44,
        paddingVertical: 10,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 24,
        borderWidth: 1,
        borderColor: colors.border,
    },
    selected: { backgroundColor: colors.olive, borderColor: colors.olive },
    label: { color: colors.olive, fontFamily: fonts.medium, fontSize: 14 },
});
