import { useFonts } from 'expo-font';
import 'react-native-reanimated';
import AppNavigator from './AppNavigator';

// import { Animal_vision_Manager } from '@/MasterManager';

export default function RootLayout() {
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    InterRegular: require('../assets/fonts/Inter_18pt-Regular.ttf'),
    InterLight: require('../assets/fonts/Inter_18pt-Light.ttf'),
    InterMedium: require('../assets/fonts/Inter_18pt-Medium.ttf'),
    InterBlack: require('../assets/fonts/Inter_18pt-Black.ttf'),
    InterBold: require('../assets/fonts/Inter_18pt-Bold.ttf'),
    InterSemiBold: require('../assets/fonts/Inter_18pt-SemiBold.ttf')
  });

  if (!loaded) {
    return null;
  }

  return (
    <AppNavigator/>
    // <Animal_vision_Manager/>
  );
}
