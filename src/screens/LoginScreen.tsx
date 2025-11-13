import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { signInWithGoogle } from '../services/googleAuth';

const LoginScreen = () => {
  const { signIn } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      const response = await signInWithGoogle();

      if (response.type === 'success' && response.user) {
        await signIn(response.user);
      } else if (response.type === 'error') {
        Alert.alert('Sign In Error', response.error || 'Something went wrong');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to sign in with Google');
      console.error('Sign in error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* App Logo/Title */}
        <View style={styles.header}>
          <Text style={styles.title}>🎵 AiPhonics</Text>
          <Text style={styles.subtitle}>Learn Phonics with Fun!</Text>
        </View>

        {/* Welcome Message */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeText}>
            Welcome to AiPhonics, where learning to read is an adventure!
          </Text>
          <Text style={styles.descriptionText}>
            Master sounds, blend words, and build your reading skills step by step.
          </Text>
        </View>

        {/* Google Sign In Button */}
        <TouchableOpacity
          style={styles.googleButton}
          onPress={handleGoogleSignIn}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Text style={styles.googleIcon}>G</Text>
              <Text style={styles.googleButtonText}>Sign in with Google</Text>
            </>
          )}
        </TouchableOpacity>

        {/* Kids-friendly decorative elements */}
        <View style={styles.decorations}>
          <Text style={styles.emoji}>📚</Text>
          <Text style={styles.emoji}>🌟</Text>
          <Text style={styles.emoji}>🎨</Text>
          <Text style={styles.emoji}>✨</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f9ff',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#6366f1',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 24,
    color: '#818cf8',
    fontWeight: '600',
  },
  welcomeSection: {
    alignItems: 'center',
    marginBottom: 50,
    paddingHorizontal: 20,
  },
  welcomeText: {
    fontSize: 20,
    color: '#334155',
    textAlign: 'center',
    marginBottom: 15,
    fontWeight: '600',
  },
  descriptionText: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    lineHeight: 24,
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6366f1',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 30,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    minWidth: 250,
    justifyContent: 'center',
  },
  googleIcon: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginRight: 12,
  },
  googleButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  decorations: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: 60,
  },
  emoji: {
    fontSize: 40,
  },
});

export default LoginScreen;
