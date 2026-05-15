import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Import Screens
import HomeScreen from './src/screens/HomeScreen';
import DuelScreen from './src/screens/DuelScreen';

// We will create these later, importing them as placeholders or leaving them out for now.
// import SurvivalScreen from './src/screens/SurvivalScreen';
// import CampaignScreen from './src/screens/CampaignScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#1A1A1D',
            elevation: 0, // Remove shadow on Android
            shadowOpacity: 0, // Remove shadow on iOS
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
            letterSpacing: 1,
          },
        }}
      >
        {/* Main Menu Screen */}
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ headerShown: false }} // Hide header on home screen for a cleaner look
        />
        
        {/* Duel Mode Screen */}
        <Stack.Screen 
          name="Duel" 
          component={DuelScreen} 
          options={{ title: 'VS MODE' }} 
        />
        
        {/* Future Screens (You can uncomment and add files later) */}
        {/* <Stack.Screen name="Survival" component={SurvivalScreen} options={{ title: 'SURVIVAL' }} /> */}
        {/* <Stack.Screen name="Campaign" component={CampaignScreen} options={{ title: 'CAMPAIGN' }} /> */}

      </Stack.Navigator>
    </NavigationContainer>
  );
}