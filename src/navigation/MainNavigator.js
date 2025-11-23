/**
 * Navegador principal con tabs inferiores
 * Basado en los mockups: Home, Cuidadores (Search), Chat, Perfil
 */

import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createStackNavigator} from '@react-navigation/stack';
import {MaterialIcons as Icon} from '@expo/vector-icons';

// Screens
import HomeScreen from '../screens/HomeScreen';
import SearchCaregiverScreen from '../screens/SearchCaregiverScreen';
import CaregiverDetailScreen from '../screens/CaregiverDetailScreen';
import ChatScreen from '../screens/ChatScreen';
import ProfileScreen from '../screens/ProfileScreen';
import MyProfileScreen from '../screens/MyProfileScreen';
import PaymentMethodScreen from '../screens/PaymentMethodScreen';
import AddCardScreen from '../screens/AddCardScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Stack para la sección de búsqueda
const SearchStack = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="SearchList" component={SearchCaregiverScreen} />
    <Stack.Screen name="CaregiverDetail" component={CaregiverDetailScreen} />
  </Stack.Navigator>
);

// Stack para la sección de perfil
const ProfileStack = () => (
  <Stack.Navigator screenOptions={{headerShown: false}}>
    <Stack.Screen name="ProfileMain" component={ProfileScreen} />
    <Stack.Screen name="MyProfile" component={MyProfileScreen} />
    <Stack.Screen name="PaymentMethod" component={PaymentMethodScreen} />
    <Stack.Screen name="AddCard" component={AddCardScreen} />
  </Stack.Navigator>
);

const MainNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        tabBarIcon: ({focused, color, size}) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = 'home';
          } else if (route.name === 'Search') {
            iconName = 'search';
          } else if (route.name === 'Chat') {
            iconName = 'chat-bubble-outline';
          } else if (route.name === 'Profile') {
            iconName = 'person';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#2196F3',
        tabBarInactiveTintColor: '#gray',
        headerShown: false,
      })}>
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{title: 'Inicio'}}
      />
      <Tab.Screen 
        name="Search" 
        component={SearchStack}
        options={{title: 'Cuidadores'}}
      />
      <Tab.Screen 
        name="Chat" 
        component={ChatScreen}
        options={{title: 'Chat'}}
      />
      <Tab.Screen 
        name="Profile" 
        component={ProfileStack}
        options={{title: 'Perfil'}}
      />
    </Tab.Navigator>
  );
};

export default MainNavigator;

