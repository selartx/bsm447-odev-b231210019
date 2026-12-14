import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import ListeScreen from './src/screens/ListeScreen';
import DetayScreen from './src/screens/DetayScreen';
import KaydedilenlerScreen from './src/screens/KaydedilenlerScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Alt sekmeler: Liste ve Kaydedilenler
function Sekmeler() {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Liste"
        component={ListeScreen}
        options={{
          title: 'Kripto Paralar',
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>📈</Text>,
        }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={KaydedilenlerScreen}
        options={{
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>⭐</Text>,
        }}
      />
    </Tab.Navigator>
  );
}

// Detay ekranı Stack ile sekmelerin üstünde açılır
export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator>
        <Stack.Screen name="Sekmeler" component={Sekmeler} options={{ headerShown: false }} />
        <Stack.Screen
          name="Detay"
          component={DetayScreen}
          options={({ route }) => ({ title: route.params.coin.name })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
