import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { categories } from '../types/recipe';
import { colors, fonts } from '../theme';
export function CategoryFilter({ selected, onChange }) {
    return <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
    {['All', ...categories].map(category => <Pressable key={category} accessibilityRole="button" accessibilityState={{ selected: selected === category }} onPress={() => onChange(category)} style={[s.chip, selected === category && { backgroundColor: colors.olive, borderColor: colors.olive }]}>
      <Text style={[s.label, selected === category && { color: colors.white }]}>{category}</Text>
    </Pressable>)}
  </ScrollView>;
}
const s = StyleSheet.create({
    chip: { minHeight: 44, paddingHorizontal: 18, paddingVertical: 12, borderRadius: 24, backgroundColor: colors.cream, borderWidth: 1, borderColor: colors.border },
    label: { color: colors.olive, fontFamily: fonts.medium, fontSize: 14 },
});
