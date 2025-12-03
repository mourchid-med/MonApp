
import React from 'react';
import { View } from 'react-native';
// Navigation
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// SafeArea
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
// Icônes
import { Ionicons } from '@expo/vector-icons'; // Nécessaire pour les icônes [cite: 173]

// Imports des écrans et composants
import AppBar from './screens/AppBar';
import HomeScreen from './screens/HomeScreen';
import DetailsScreen from './screens/DetailsScreen';
import SettingsScreen from './screens/SettingsScreen';

const Stack = createNativeStackNavigator(); // Navigation par Pile [cite: 20]
const Tab = createBottomTabNavigator();   // Navigation par Onglets [cite: 21]

// --- Navigation par pile (HomeStack) ---
// La pile HomeStack permet de naviguer de 'Accueil' vers 'Details'
function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Accueil"
        component={HomeScreen}
        // Personnalisation du header de l'écran d'accueil 
        options={{
          headerStyle: { backgroundColor: '#007AFF' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        // Changement du titre du header pour l'écran de détails [cite: 113]
        options={{ title: 'Mes Détails Personnalisés' }}
      />
    </Stack.Navigator>
  );
}

// --- Composant Principal (App) ---
// Utilise la navigation par onglets pour basculer entre les stacks
export default function App() {
  return (
    // 1. SafeAreaProvider pour initialiser le contexte de safe area [cite: 195]
    <SafeAreaProvider>
      {/* 2. SafeAreaView englobe toute l'application pour gérer les zones dangereuses [cite: 196] */}
      <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
        <NavigationContainer>
          {/* 3. Barre haute personnalisée fixe [cite: 198] */}
          <AppBar />

          {/* 4. Tab.Navigator gère les onglets de bas de page */}
          <Tab.Navigator
            // Personnalisation globale des onglets 
            screenOptions={{
              headerShown: false, // Le header est géré par la Stack ou l'AppBar
              tabBarActiveTintColor: 'blue',
              tabBarInactiveTintColor: 'gray',
              tabBarStyle: { backgroundColor: '#f0f0f0' },
              tabBarLabelStyle: { fontSize: 14 },
            }}
          >
            <Tab.Screen
              name="Maison"
              component={HomeStack}
             // Personnalisation de l'icône de l'onglet Maison 
              options={{
                tabBarIcon: ({ color, size }) => (
                  <Ionicons name="home" size={size} color={color} />
                ),
              }}
            />
            <Tab.Screen
              name="Paramètres"
              component={SettingsScreen}
              // Personnalisation de l'icône de l'onglet Paramètres
              options={{
                tabBarIcon: ({ color, size }) => (
                  <Ionicons name="settings" size={size} color={color} />
                ),
              }}
            />
          </Tab.Navigator>
        </NavigationContainer>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}