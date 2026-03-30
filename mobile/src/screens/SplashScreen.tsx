import React, { useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  StatusBar,
} from 'react-native';
import { updateSettings } from '../storage/storage';

const { width, height } = Dimensions.get('window');

interface Props {
  onContinue: () => void;
}

export default function SplashScreen({ onContinue }: Props) {
  useEffect(() => {
    updateSettings({ lastVisited: new Date().toISOString() });
  }, []);

  const handleContinue = async () => {
    await updateSettings({ onboardingComplete: true });
    onContinue();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />

      {/* Background truck image */}
      <Image
        source={require('../../assets/gemini-generated-image-2t97r12t97r12t97-1.png')}
        style={styles.backgroundImage}
        resizeMode="cover"
      />

      {/* White blur overlay at top */}
      <View style={styles.overlay} />

      {/* Logo placeholder */}
      <Text style={styles.logoText}>Logo will be here</Text>

      {/* Company slogan */}
      <Text style={styles.sloganText}>Slogan of the company</Text>

      {/* Continue button */}
      <TouchableOpacity style={styles.button} onPress={handleContinue} activeOpacity={0.8}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>

      {/* Footer credit */}
      <Text style={styles.footerText}>developed by Pure Technology</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    width: '100%',
  },
  backgroundImage: {
    position: 'absolute',
    top: height * 0.31,
    left: 0,
    width: width,
    height: height * 0.69,
  },
  overlay: {
    position: 'absolute',
    top: -height * 0.22,
    left: width / 2 - width * 0.91,
    width: width * 1.82,
    height: height * 0.7,
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 400,
  },
  logoText: {
    position: 'absolute',
    top: height * 0.165,
    fontFamily: 'System',
    fontWeight: '500',
    fontSize: 24,
    color: '#000000',
    textAlign: 'center',
  },
  sloganText: {
    position: 'absolute',
    top: height * 0.238,
    width: width * 0.96,
    fontFamily: 'System',
    fontWeight: '700',
    fontSize: 24,
    color: '#e21926',
    textAlign: 'center',
  },
  button: {
    position: 'absolute',
    bottom: height * 0.109,
    width: width * 0.918,
    height: 50,
    backgroundColor: '#e21825',
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontFamily: 'System',
    fontWeight: '700',
    fontSize: 16,
    color: '#ffffff',
  },
  footerText: {
    position: 'absolute',
    bottom: height * 0.035,
    fontFamily: 'System',
    fontWeight: '300',
    fontSize: 12,
    color: '#ffffff',
    textAlign: 'center',
  },
});
