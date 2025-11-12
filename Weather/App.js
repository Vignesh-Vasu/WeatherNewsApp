import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import WeatherScreen from './src/screens/WeatherScreen';
import NewsScreen from './src/screens/NewsScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import { Ionicons } from '@expo/vector-icons';
import { TempUnitProvider } from "./src/context/TempUnitContext";


const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <TempUnitProvider>
    <NavigationContainer>
      <Tab.Navigator 
       screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let iconName = 'sunny';
          if (route.name === 'Weather') iconName = 'sunny';
          else if (route.name === 'News') iconName = 'newspaper';
          else if (route.name === 'Profile') iconName = 'person-circle';
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#1e90ff',
        tabBarInactiveTintColor: 'gray',
        tabBarLabelStyle: { 
          fontSize: 12.5,
          fontFamily: 'Georgia',
          fontWeight: 'bold',
        }
      })}
      >
        <Tab.Screen name='Weather' component={WeatherScreen}/>
        <Tab.Screen name='News' component={NewsScreen}/>
        <Tab.Screen name='Profile' component={ProfileScreen}/>
      </Tab.Navigator>
    </NavigationContainer>
    </TempUnitProvider>
  );
}
