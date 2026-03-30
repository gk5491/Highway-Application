import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
} from 'react-native';

interface Props {
  onBack: () => void;
}

export default function HomeScreen({ onBack }: Props) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#e21825" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Bsid Trucking</Text>
      </View>

      <View style={styles.body}>
        <Text style={styles.welcomeText}>Welcome to Bsid Trucking</Text>
        <Text style={styles.subText}>Your trusted logistics partner</Text>
      </View>

      <TouchableOpacity style={styles.backButton} onPress={onBack} activeOpacity={0.8}>
        <Text style={styles.backButtonText}>Back to Splash</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#e21825',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontFamily: 'System',
    fontWeight: '700',
    fontSize: 22,
    color: '#ffffff',
  },
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  welcomeText: {
    fontFamily: 'System',
    fontWeight: '700',
    fontSize: 26,
    color: '#333333',
    textAlign: 'center',
    marginBottom: 12,
  },
  subText: {
    fontFamily: 'System',
    fontWeight: '400',
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
  },
  backButton: {
    margin: 24,
    padding: 16,
    backgroundColor: '#e21825',
    borderRadius: 25,
    alignItems: 'center',
  },
  backButtonText: {
    fontFamily: 'System',
    fontWeight: '700',
    fontSize: 16,
    color: '#ffffff',
  },
});
