import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Body, Heading } from '../components/UI';
import AppScreen from '../components/AppScreen';
import AppButton from '../components/AppButton';
import { FoodArt } from '../components/FoodArt';
import { Logo } from '../components/Logo';
import { colors, fonts } from '../theme';
export default function WelcomeScreen() {
    function openLogin() {
        router.push('/login');
    }
    return (<AppScreen>
      <Logo large/>
      <FoodArt kind="wrap" height={260}/>
      <Heading large>A little book.{'\n'}A lot of flavor.</Heading>
      <Body>Your favorite recipes, all in one place.</Body>
      <Body>Save the dishes you love. Make them yours, one recipe at a time.</Body>
      <View style={styles.spacer}/>
      <AppButton text="Get Started  →" onPress={openLogin}/>
      <Text style={styles.caption}>Made for your everyday kitchen</Text>
    </AppScreen>);
}
const styles = StyleSheet.create({
    spacer: { flex: 1, minHeight: 8 },
    caption: {
        fontFamily: fonts.regular,
        fontSize: 12,
        color: colors.muted,
        textAlign: 'center',
    },
});
