import { router } from 'expo-router';
import { View, Pressable, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts } from '../theme';

export default function BottomBar({ section, onChange }) {
    const tabs = [
        { title: 'Feed', icon: 'compass', action: () => onChange('Feed') },
        { title: 'Cookbook', icon: 'book', action: () => onChange('Cookbook') },
        { title: 'Add', icon: 'add-circle', action: () => router.push('/recipe-form') },
        { title: 'Profile', icon: 'person', action: () => router.push('/profile') },
    ];
    return (
        <View style={s.bar}>
            {tabs.map((tab) => {
                const active = section === tab.title;
                const color = active ? colors.terracotta : colors.olive;
                return (
                    <Pressable
                        key={tab.title}
                        accessibilityLabel={tab.title}
                        accessibilityRole="button"
                        accessibilityState={{ selected: active }}
                        onPress={tab.action}
                        style={s.tab}
                    >
                        <Ionicons
                            name={active ? tab.icon : tab.icon + '-outline'}
                            size={25}
                            color={color}
                        />
                        <Text style={{ fontFamily: fonts.bold, fontSize: 12, color }}>{tab.title}</Text>
                    </Pressable>
                );
            })}
        </View>
    );
}
const s = StyleSheet.create({
    bar: {
        width: '100%',
        maxWidth: 560,
        alignSelf: 'center',
        flexDirection: 'row',
        backgroundColor: colors.white,
        borderTopWidth: 1,
        borderColor: colors.beige,
        paddingVertical: 9,
    },
    tab: { flex: 1, gap: 4, alignItems: 'center', justifyContent: 'center', minHeight: 50 },
});
