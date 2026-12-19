import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts } from '../theme';
import { FoodArt } from './FoodArt';
import { TextAction, Feedback } from './UI';

export default function PhotoPicker({ value, onChange, busy, setBusy }) {
    const [error, setError] = useState('');
    const [showCovers, setShowCovers] = useState(false);

    async function choosePhoto() {
        setError('');
        try {
            const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'] });
            if (result.canceled) return;
            setBusy(true);
            const photo = result.assets[0];
            const context = ImageManipulator.manipulate(photo.uri);
            if (Math.max(photo.width, photo.height) > 960) {
                context.resize(photo.width > photo.height ? { width: 960 } : { height: 960 });
            }
            const image = await context.renderAsync();
            const file = await image.saveAsync({ format: SaveFormat.JPEG, compress: 0.76, base64: true });
            if (!file.base64 || file.base64.length > 849970) {
                setError('This photo is too large. Try a smaller one.');
                return;
            }
            onChange('data:image/jpeg;base64,' + file.base64);
            setShowCovers(false);
        } catch {
            setError('Could not read this photo. Try another image.');
        } finally {
            setBusy(false);
        }
    }

    return (
        <View style={{ gap: 8 }}>
            {value !== 'none' && <FoodArt kind={value} />}
            <Pressable accessibilityRole="button" style={s.upload} onPress={choosePhoto} disabled={busy}>
                <Ionicons name="camera-outline" size={23} color={colors.olive} />
                <Text style={s.label}>
                    {busy ? 'Preparing photo…' : value === 'none' ? 'Add your own photo' : 'Change photo'}
                </Text>
            </Pressable>
            <View style={s.links}>
                <TextAction
                    title={showCovers ? 'Hide covers' : 'Browse covers'}
                    onPress={() => setShowCovers(!showCovers)}
                />
                {value !== 'none' && <TextAction title="Remove photo" onPress={() => onChange('none')} />}
            </View>
            {showCovers && (
                <View style={s.grid}>
                    {['pancakes', 'wrap', 'salad', 'pasta', 'cake', 'hummus'].map((kind) => (
                        <Pressable
                            key={kind}
                            accessibilityRole="button"
                            accessibilityLabel={kind + ' cover'}
                            style={{ width: '31%' }}
                            onPress={() => {
                                onChange(kind);
                                setShowCovers(false);
                                setError('');
                            }}
                        >
                            <FoodArt kind={kind} />
                        </Pressable>
                    ))}
                </View>
            )}
            {!!error && <Feedback message={error} error />}
        </View>
    );
}
const s = StyleSheet.create({
    upload: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        padding: 20,
        backgroundColor: colors.sage,
        borderRadius: 16,
    },
    label: { fontFamily: fonts.bold, fontSize: 16, color: colors.olive },
    links: { flexDirection: 'row', justifyContent: 'space-between' },
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
