import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'; // Built-in Expo icons

export default function HomeScreen({ navigation }) {
  // Animation value for the main button pulse effect
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Create a continuous breathing/pulsing animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        })
      ])
    ).start();
  }, [pulseAnim]);

  return (
    <SafeAreaView style={styles.container}>
      
      {/* Top Profile / Stats Bar */}
      <View style={styles.topBar}>
        <View style={styles.profileSection}>
          <View style={styles.avatarCircle}>
            <Ionicons name="person" size={20} color="#1A1A1D" />
          </View>
          <Text style={styles.playerName}>Player One</Text>
        </View>
        <View style={styles.coinSection}>
          <Text style={styles.coinText}>1,250</Text>
          <MaterialCommunityIcons name="star-four-points" size={20} color="#F4D03F" />
        </View>
      </View>

      {/* Title Section */}
      <View style={styles.titleContainer}>
        <Text style={styles.titleText}>TIME</Text>
        <Text style={styles.subtitleText}>DUEL</Text>
      </View>

      {/* Game Modes Menu */}
      <View style={styles.menuContainer}>
        
        {/* Animated MAIN BUTTON (Duel Mode) */}
        <Animated.View style={{ transform: [{ scale: pulseAnim }], marginBottom: 20 }}>
          <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.navigate('Duel')}>
            <LinearGradient
              colors={['#FF416C', '#FF4B2B']} // Aggressive Red/Pink Gradient
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.mainButton}
            >
              <MaterialCommunityIcons name="sword-cross" size={32} color="#FFF" style={styles.buttonIcon} />
              <View style={styles.buttonTextContainer}>
                <Text style={styles.buttonTitle}>DUEL MODE</Text>
                <Text style={styles.buttonSubtitle}>Play Vs Friend • Best of 3</Text>
              </View>
              <Ionicons name="chevron-forward" size={24} color="#FFF" opacity={0.7} />
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        {/* Secondary Button: Survival */}
        <TouchableOpacity activeOpacity={0.8}>
          <LinearGradient
            colors={['#1CB5E0', '#000851']} // Cyber Blue Gradient
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.secondaryButton}
          >
            <Ionicons name="infinite" size={28} color="#FFF" style={styles.buttonIcon} />
            <View style={styles.buttonTextContainer}>
              <Text style={styles.buttonTitle}>SURVIVAL</Text>
              <Text style={styles.buttonSubtitle}>Endless Mode • High Score</Text>
            </View>
            <Ionicons name="lock-closed" size={20} color="#FFF" opacity={0.5} />
          </LinearGradient>
        </TouchableOpacity>

        {/* Secondary Button: Campaign */}
        <TouchableOpacity activeOpacity={0.8}>
          <LinearGradient
            colors={['#8E2DE2', '#4A00E0']} // Deep Purple Gradient
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.secondaryButton}
          >
            <MaterialCommunityIcons name="map-marker-path" size={28} color="#FFF" style={styles.buttonIcon} />
            <View style={styles.buttonTextContainer}>
              <Text style={styles.buttonTitle}>CAMPAIGN</Text>
              <Text style={styles.buttonSubtitle}>50 Stages of Pain</Text>
            </View>
            <Ionicons name="lock-closed" size={20} color="#FFF" opacity={0.5} />
          </LinearGradient>
        </TouchableOpacity>

      </View>

      {/* Bottom Settings/Shop Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.iconButton}>
          <Ionicons name="settings-sharp" size={28} color="#A6A6A6" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Ionicons name="cart" size={28} color="#A6A6A6" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Ionicons name="stats-chart" size={28} color="#A6A6A6" />
        </TouchableOpacity>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F13', // Very dark, almost black background
    alignItems: 'center',
    justifyContent: 'space-between', // Spreads top bar, title, menu, and bottom bar
    paddingVertical: 40,
  },
  
  // Top Bar Styles
  topBar: {
    flexDirection: 'row',
    width: '90%',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E24',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
  },
  avatarCircle: {
    backgroundColor: '#00C853',
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  playerName: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  coinSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E24',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
  },
  coinText: {
    color: '#F4D03F',
    fontWeight: '900',
    fontSize: 16,
    marginRight: 8,
  },

  // Title Styles
  titleContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  titleText: {
    color: '#FFFFFF',
    fontSize: 65,
    fontWeight: '900',
    letterSpacing: 10,
    marginBottom: -20,
    textShadowColor: 'rgba(255, 255, 255, 0.2)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 10,
  },
  subtitleText: {
    color: '#FF416C', // Matches the Duel button
    fontSize: 65,
    fontWeight: '900',
    letterSpacing: 10,
    textShadowColor: 'rgba(255, 65, 108, 0.4)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 15,
  },

  // Menu Styles
  menuContainer: {
    width: '90%',
    marginTop: 30,
  },
  mainButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderRadius: 20,
    elevation: 10,
    shadowColor: '#FF4B2B',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderRadius: 15,
    marginBottom: 15,
    opacity: 0.9,
  },
  buttonIcon: {
    marginRight: 15,
  },
  buttonTextContainer: {
    flex: 1,
  },
  buttonTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 1,
  },
  buttonSubtitle: {
    color: '#FFFFFF',
    fontSize: 12,
    marginTop: 3,
    opacity: 0.7,
    fontWeight: '500',
  },

  // Bottom Bar Styles
  bottomBar: {
    flexDirection: 'row',
    width: '60%',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  iconButton: {
    backgroundColor: '#1E1E24',
    padding: 12,
    borderRadius: 15,
  },
});