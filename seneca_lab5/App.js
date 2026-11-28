
import 'react-native-gesture-handler';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  button: {
    backgroundColor: '#2196F3',
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 2,
    elevation: 2,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '500',
  },

  aboutContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
});

function CustomButton({ title, onPress }) {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <CustomButton
        title="PROFILE"
        onPress={() => navigation.navigate('Profile')}
      />
    </View>
  );
}

function ProfileScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <CustomButton
        title="GO BACK HOME"
        onPress={() => navigation.navigate('Home')}
      />
    </View>
  );
}

function AboutScreen({ navigation }) {
  return (
    <View style={styles.aboutContainer}>
      <CustomButton
        title="GO HOME"
        onPress={() => navigation.getParent()?.navigate('Main')}
      />
    </View>
  );
}

function HomeStack() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#FFFFFF',
        },
        headerTintColor: '#222222',
        headerTitleStyle: {
          fontSize: 16,
          fontWeight: '500',
        },
      }}
    >
      <Stack.Screen
        name="Home"
        component={HomeScreen}
      />

      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
      />
    </Stack.Navigator>
  );
}

function AboutStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#FFFFFF',
        },
        headerTintColor: '#222222',
      }}
    >
      <Stack.Screen
        name="About"
        component={AboutScreen}
      />
    </Stack.Navigator>
  );
}

function DrawerNavigation() {
  return (
    <Drawer.Navigator
      initialRouteName="Main"
      screenOptions={{
        headerShown: false,
        drawerActiveTintColor: '#2196F3',
        drawerActiveBackgroundColor: '#E3F2FD',
        drawerInactiveTintColor: '#555555',
      }}
    >
      <Drawer.Screen
        name="Main"
        component={HomeStack}
        options={{
          drawerLabel: 'Home',
        }}
      />

      <Drawer.Screen
        name="AboutSection"
        component={AboutStack}
        options={{
          drawerLabel: 'About',
        }}
      />
    </Drawer.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <DrawerNavigation />
    </NavigationContainer>
  );
}

