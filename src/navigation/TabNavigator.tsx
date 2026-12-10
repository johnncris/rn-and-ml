import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';

import PredictScreen from '../screens/PredictScreen';
import TreinarScreen from '../screens/TreinarScreen';
import AboutScreen   from '../screens/AboutScreen';
import colors        from '../theme/colors';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({

        headerShown: false,

        tabBarIcon: ({ focused, color, size }) => {
          let iconName: React.ComponentProps<typeof MaterialIcons>['name'];

          if (route.name === 'Classificar') {
            iconName = focused ? 'search' : 'search';
          } else if (route.name === 'Treinar') {
            iconName = 'science';
          } else {
            iconName = focused ? 'info' : 'info-outline';
          }

          return <MaterialIcons name={iconName} size={size} color={color} />;
        },

  
        tabBarActiveTintColor:   colors.primary,      
        tabBarInactiveTintColor: colors.textSecondary, 

        
        tabBarStyle: {
          backgroundColor: colors.surface,             
          borderTopColor: colors.border,               
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 8,
          paddingTop: 4,

         
          elevation: 8,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.08,
          shadowRadius: 4,
        },

        
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          letterSpacing: 0.3,
        },
      })}
    >
      
      <Tab.Screen
        name="Classificar"
        component={PredictScreen}
      />

      
      <Tab.Screen
        name="Treinar"
        component={TreinarScreen}
      />

      
      <Tab.Screen
        name="Sobre"
        component={AboutScreen}
      />
    </Tab.Navigator>
  );
}
