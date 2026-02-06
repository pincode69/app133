import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import {
  Dimensions,
  ImageBackground,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export default function LaunchScreen() {
  const router = useRouter();

  const handleApp = async () => {
    await AsyncStorage.setItem('wasOnLaunch', 'true');
    router.replace('/(tabs)/home');
  };  

  return (
    <SafeAreaProvider style={styles.container}>
      <ImageBackground
        source={require('@/assets/images/content/bg.png')}
        style={styles.background}
        resizeMode="cover"
      >
        {/* <ThemedView style={styles.circle}></ThemedView> */}
        <SafeAreaView style={styles.safeContainer}>
          <ThemedView style={styles.btnWrap}>
            {/* <Image style={styles.logo} source={require('@/assets/images/pages/logo-blue.png')}/> */}
            {/* <ThemedText type="title" style={styles.title}>Convert</ThemedText> */}
            {/* <ThemedText type="subtitle" style={styles.subtitle}>Instantly generate strong, random passwords to protect your accounts.</ThemedText> */}
            <TouchableOpacity style={styles.btn} onPress={handleApp}>
              <ThemedText type="defaultSemiBold" style={styles.btnText}>Next</ThemedText>
            </TouchableOpacity>
          </ThemedView>
        </SafeAreaView>
      </ImageBackground>        
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(16, 78, 179, 1)',
    flexDirection: 'column'
  },
  background: {
    flex: 1,
    width: '100%',
    position: 'relative',
  },
  safeContainer: {
    flex: 1,
    flexDirection: 'column'
  },
  btnWrap: {
    position: 'absolute',
    bottom: 50,
    left: 16,
    right: 16,
    backgroundColor: 'transparent',
  },
  btn: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 16,
    gap: 16,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  btnText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: 600,
    color: 'rgba(16, 78, 179, 1)',
  },
  title: {
    color: 'rgba(9, 33, 0, 1)',
    textAlign: 'center',
    fontSize: 24,
    marginBottom: 6
  },
  subtitle: {
    color: 'rgba(85, 103, 136, 1)',
    textAlign: 'center',
    marginBottom: 20
  },
  // circle: {
  //   borderRadius: 300,
  //   backgroundColor: '#FFF',
  //   width: 600,
  //   height: 600,
  //   position: 'absolute',
  //   bottom: -300,
  //   left: (width/2)-300,
  // },
  logo: {
    marginBottom: 13,
    alignSelf: 'center'
  }
});
