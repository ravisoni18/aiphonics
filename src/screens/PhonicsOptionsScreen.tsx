import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { PhonicsOption } from '../types';

const PhonicsOptionsScreen = () => {
  const { user, signOut } = useAuth();

  const phonicsOptions: PhonicsOption[] = [
    {
      id: 'sounds',
      title: '🔤 Letter Sounds',
      description: 'Learn individual letter sounds and phonemes',
      icon: '🔊',
      color: '#ef4444',
    },
    {
      id: 'blending',
      title: '🔗 Blending Sounds',
      description: 'Practice blending: br, sn, tr, ch, sh, th, and more!',
      icon: '🎯',
      color: '#f59e0b',
    },
    {
      id: 'two-letter',
      title: '✌️ Two-Letter Words',
      description: 'Master simple words: at, it, in, on, up',
      icon: '📖',
      color: '#10b981',
    },
    {
      id: 'three-letter',
      title: '🎨 Three-Letter Words',
      description: 'Build words: cat, dog, sun, run, fun',
      icon: '📚',
      color: '#3b82f6',
    },
    {
      id: 'four-letter',
      title: '⭐ Four-Letter Words',
      description: 'Challenge yourself: book, jump, stop, play',
      icon: '🏆',
      color: '#8b5cf6',
    },
  ];

  const handleOptionPress = (option: PhonicsOption) => {
    // This will be implemented to navigate to the actual learning activity
    Alert.alert(
      option.title,
      `Starting ${option.description}\n\nThis activity will be implemented in the next phase!`,
      [{ text: 'OK' }]
    );
  };

  const handleSignOut = async () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            try {
              await signOut();
            } catch (error) {
              Alert.alert('Error', 'Failed to sign out');
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with User Info */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, {user?.name?.split(' ')[0]}! 👋</Text>
          <Text style={styles.subtitle}>What would you like to learn today?</Text>
        </View>
        <TouchableOpacity onPress={handleSignOut} style={styles.signOutButton}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>

      {/* Phonics Options Grid */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          {phonicsOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={[styles.optionCard, { borderLeftColor: option.color }]}
              onPress={() => handleOptionPress(option)}
              activeOpacity={0.7}
            >
              <View style={styles.cardContent}>
                <Text style={styles.optionIcon}>{option.icon}</Text>
                <Text style={styles.optionTitle}>{option.title}</Text>
                <Text style={styles.optionDescription}>{option.description}</Text>
                <View style={[styles.startButton, { backgroundColor: option.color }]}>
                  <Text style={styles.startButtonText}>Start Learning →</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Fun Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>🌟 Keep learning and have fun! 🌟</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    backgroundColor: '#6366f1',
    padding: 20,
    paddingTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#e0e7ff',
  },
  signOutButton: {
    backgroundColor: '#4f46e5',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  signOutText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  grid: {
    gap: 16,
  },
  optionCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderLeftWidth: 6,
  },
  cardContent: {
    alignItems: 'flex-start',
  },
  optionIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  optionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
  },
  optionDescription: {
    fontSize: 15,
    color: '#64748b',
    marginBottom: 16,
    lineHeight: 22,
  },
  startButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignSelf: 'stretch',
    alignItems: 'center',
  },
  startButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    paddingVertical: 30,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 18,
    color: '#6366f1',
    fontWeight: '600',
  },
});

export default PhonicsOptionsScreen;
