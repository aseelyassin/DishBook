import { Modal, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';
import { Feedback, Heading } from './UI';
import AppButton from './AppButton';
export function DeleteConfirmation({ visible, saving, error, onCancel, onDelete }) {
    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={() => {
                if (!saving) onCancel();
            }}
        >
            <View style={s.overlay}>
                <View accessibilityViewIsModal style={s.dialog}>
                    <Heading>Delete this recipe?</Heading>
                    <Text style={s.text}>
                        Are you sure you want to delete this recipe? This action cannot be undone.
                    </Text>
                    {error ? <Feedback message={error} error /> : null}
                    <AppButton
                        text={saving ? 'Deleting…' : 'Delete'}
                        onPress={onDelete}
                        destructive
                        disabled={saving}
                    />
                    <AppButton text="Cancel" onPress={onCancel} secondary disabled={saving} />
                </View>
            </View>
        </Modal>
    );
}
const s = StyleSheet.create({
    overlay: {
        flex: 1,
        padding: 24,
        backgroundColor: '#17231BD9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    dialog: {
        width: '100%',
        maxWidth: 420,
        backgroundColor: colors.cream,
        borderRadius: 24,
        padding: 24,
        gap: 20,
    },
    text: { color: colors.muted, fontFamily: fonts.regular, fontSize: 16, lineHeight: 25 },
});
