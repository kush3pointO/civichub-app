import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { COLORS } from './src/constants/theme';

// Screens
import CitySelectionScreen from './src/screens/CitySelectionScreen';
import AreaSelectionScreen from './src/screens/AreaSelectionScreen';
import IssueCategoryScreen from './src/screens/IssueCategoryScreen';
import ContactDisplayScreen from './src/screens/ContactDisplayScreen';
import ExploreScreen from './src/screens/ExploreScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <>
      <StatusBar style="light" backgroundColor={COLORS.primary} />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="CitySelection"
          screenOptions={{
            headerStyle: {
              backgroundColor: COLORS.primary,
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        >
          <Stack.Screen 
            name="CitySelection" 
            component={CitySelectionScreen}
            options={{ title: 'CivicHub' }}
          />
          <Stack.Screen 
            name="AreaSelection" 
            component={AreaSelectionScreen}
            options={{ title: 'Select Area' }}
          />
          <Stack.Screen 
            name="IssueCategory" 
            component={IssueCategoryScreen}
            options={{ title: 'What do you need?' }}
          />
          <Stack.Screen 
            name="ContactDisplay" 
            component={ContactDisplayScreen}
            options={{ title: 'Contact Information' }}
          />
          <Stack.Screen 
            name="Explore" 
            component={ExploreScreen}
            options={{ title: 'Explore' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
