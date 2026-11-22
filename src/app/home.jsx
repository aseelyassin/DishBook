import { router } from 'expo-router';
import AppScreen from '../components/AppScreen';
import AppButton from '../components/AppButton';
import { Heading } from '../components/UI';
export default function HomeScreen() {
    function handleLogout() {
        router.dismissTo('/login');
    }
    return (<AppScreen>
      <Heading large>My cookbook</Heading>
      <AppButton text="Log out" onPress={handleLogout}/>
    </AppScreen>);
}
