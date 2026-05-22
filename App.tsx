
import React from 'react';
import { StatusBar } from 'expo-status-bar';

import { NavigationContainer } from '@react-navigation/native';

import TabNavigator from './src/navigation/TabNavigator';
import colors from './src/theme/colors';


export default function App() {
  return (
    <NavigationContainer>

      <StatusBar style="light" backgroundColor={colors.primary} />

      <TabNavigator />

    </NavigationContainer>
  );
}
