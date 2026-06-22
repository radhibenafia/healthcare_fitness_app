import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text, Button, StyleSheet, TouchableOpacity } from 'react-native';
import Home from './component/Home';
import Profil from './component/profil';
import ProfilDetail from './component/ProfilDetail';

import AppelApi from './component/AppelApi';
import AppelBackend from './component/AppelBackend';

import CreateAccountScreen from './component/CreateAccount';
import LoginScreen from './component/Login';
import ContactScreen from './component/ContactDirection';
import { StackScreen } from 'react-native-screens';
import addImage from './component/AddImage';
import AllAccount from './component/AllAccount';
import ChatScreen from './component/Chat';
import { LinearGradient } from 'expo-linear-gradient';
import WeatherApp from './component/Weather';
import Privacy from './component/Privacy';
import PasCount from './component/PasCount';
import searchApi from './componentsecond/SearchApi';
import NotificationScreen from './componentsecond/Notification';
import FitnessScreen from './componentsecond/Fitness';
import Form from './componentsecond/Form';
import Dataform from './componentsecond/Dataform';
import ChatAi from './componentspecifique/Chatai';
import FoodTracker from './componentspecifique/FoodTracker';
import ActivityTracker from './componentspecifique/ActivityTracker';
import Live from './componentspecifique/Live';
import MeetCoach from './componentspecifique/MeetCoach';
import ImageFood from './componentspecifique/ImageFood';
import FoodTrackerSecond from './componentspecifique/FoodTrackerSecond';
import PrivacySecond from './component/PrivacySecond';
import Test from "./component/Test";




type RootStackParamList = {
  Main: undefined;
  Home: undefined;
  Profil: undefined;
  ProfilDetail: undefined;

  AppelApi: undefined;
  AppelBackend: undefined;

  loginScreen: undefined;
  createAccountScreen: undefined;
  contactScreen: undefined;
  addImage: undefined;
  allAccount: undefined;
  chatScreen: undefined;
  Privacy: undefined;
  WeatherApp: undefined;
  PasCount: undefined;
  searchApi: undefined;
  notificationScreen: undefined;
  FitnessScreen: undefined;
  Form: undefined;
  Dataform: undefined;
  ChatAi: undefined;
  FoodTracker: undefined;
  ActivityTracker: undefined;
  Live: undefined;
  MeetCoach: undefined;
  ImageFood: undefined;
  FoodTrackerSecond: undefined;
  PrivacySecond: undefined;
  Test: undefined;

}
const Stack = createNativeStackNavigator<RootStackParamList>();
function MainScreen({ navigation }: { navigation: any }) {
  return (
    <LinearGradient
      colors={["#1f1f1f", "#3a3a3a", "#111827"]}
      style={styles.container}
    >
      {/* Cercles décoratifs */}
      <View style={styles.overlayCircleTopLeft} />
      <View style={styles.overlayCircleTopRight} />
      <View style={styles.overlayCircleBottomLeft} />
      <View style={styles.overlayCircleBottomRight} />

      {/* Logo et titres */}
      <Text style={styles.logo}>VitaSync</Text>
      <Text style={styles.title}>Healthcare{"\n"}App</Text>
      <Text style={styles.subtitle}>Fully coded by Radhi Ben Afia</Text>

      {/* Boutons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("loginScreen")}
        >
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>


      </View>
    </LinearGradient>
  );
}
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Main">
        <Stack.Screen name="Main" component={MainScreen} />

        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Profil" component={Profil} />
        <Stack.Screen name="ProfilDetail" component={ProfilDetail} options={{ title: 'Profil Détaillé' }} />

        <Stack.Screen name="AppelApi" component={AppelApi} options={{ title: 'Appel API' }} />
        <Stack.Screen name="AppelBackend" component={AppelBackend} options={{ title: 'Appel Backend' }} />

        <Stack.Screen name="loginScreen" component={LoginScreen} />
        <Stack.Screen name="createAccountScreen" component={CreateAccountScreen} />
        <Stack.Screen name="contactScreen" component={ContactScreen} />
        <Stack.Screen name="addImage" component={addImage} />
        <Stack.Screen name="allAccount" component={AllAccount} />
        <Stack.Screen name="chatScreen" component={ChatScreen} />
        <Stack.Screen name="Privacy" component={Privacy} />
        <Stack.Screen name="WeatherApp" component={WeatherApp} />
        <Stack.Screen name="PasCount" component={PasCount} />
        <Stack.Screen name="searchApi" component={searchApi} />
        <Stack.Screen name="notificationScreen" component={NotificationScreen} />
        <Stack.Screen name="FitnessScreen" component={FitnessScreen} />
        <Stack.Screen name="Form" component={Form} />
        <Stack.Screen name="Dataform" component={Dataform} />
        <Stack.Screen name="ChatAi" component={ChatAi} />
        <Stack.Screen name="FoodTracker" component={FoodTracker} />
        <Stack.Screen name="ActivityTracker" component={ActivityTracker} />
        <Stack.Screen name="Live" component={Live} />
        <Stack.Screen name="MeetCoach" component={MeetCoach} />
        <Stack.Screen name="ImageFood" component={ImageFood} />
        <Stack.Screen name="FoodTrackerSecond" component={FoodTrackerSecond} />
        <Stack.Screen name="PrivacySecond" component={PrivacySecond} />
        <Stack.Screen name="Test" component={Test} />


      </Stack.Navigator>
    </NavigationContainer>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 30,
  },
  logo: {
    color: "#f9fafb",
    fontSize: 28,
    fontWeight: "900",
    marginBottom: 20,
    textAlign: "center",
  },
  title: {
    fontSize: 48,
    fontWeight: "bold",
    color: "#f9fafb",
    marginBottom: 10,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#9ca3af",
    marginBottom: 50,
    textAlign: "center",
  },
  buttonContainer: {
    alignItems: "center",
  },
  button: {
    width: "100%",
    backgroundColor: "#22d3ee",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  buttonText: {
    color: "#111827",
    fontWeight: "800",
    fontSize: 16,
  },
  overlayCircleTopLeft: {
    position: "absolute",
    width: 200,
    height: 200,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 100,
    top: -50,
    left: -50,
  },
  overlayCircleTopRight: {
    position: "absolute",
    width: 250,
    height: 250,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 125,
    top: 50,
    right: -80,
  },
  overlayCircleBottomLeft: {
    position: "absolute",
    width: 200,
    height: 200,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 100,
    bottom: 100,
    left: -60,
  },
  overlayCircleBottomRight: {
    position: "absolute",
    width: 180,
    height: 180,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 90,
    bottom: -40,
    right: -40,
  },
});