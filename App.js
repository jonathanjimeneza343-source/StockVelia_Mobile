import React from "react";
import { StyleSheet, View, Image, StatusBar } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { PaperProvider, MD3LightTheme, Appbar, Text } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import InicioScreen from "./src/screens/InicioScreen";
import ProductosScreen from "./src/screens/ProductosScreen";
import ContactoScreen from "./src/screens/ContactoScreen";
import NuevoProductoScreen from "./src/screens/NuevoProductoScreen";
import LoginScreen from "./src/screens/LoginScreen";
import RegisterScreen from "./src/screens/RegisterScreen";
import ScannerLevelScreen from "./src/screens/ScannerLevelScreen";
import SolicitudesScreen from "./src/screens/SolicitudesScreen";
import DetalleSolicitudScreen from "./src/screens/DetalleSolicitudScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: "#6818A5",
    secondary: "#B14AED",
    tertiary: "#EBD3FF",
    background: "#FAF7FC",
    surface: "#FFFFFF",
    text: "#130029",
  },
};

function MainTabs({ navigation }) {
  const handleLogout = () => {
    // Vibración suave para el botón de salir
    Haptics.selectionAsync();
    navigation.replace("Login");
  };

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#250146" />
      <Appbar.Header style={styles.header}>
        <View style={styles.headerContainer}>
          <View style={styles.headerLeftGroup}>
            <Image
              source={require("./assets/image.png")}
              style={styles.headerLogo}
            />
            <View style={styles.headerTextContainer}>
              <Text style={styles.headerTitle}>StockVelia</Text>
              <Text style={styles.headerSubtitle}>
                Plataforma de Trazabilidad Comercial
              </Text>
            </View>
          </View>

          <Appbar.Action
            icon="logout"
            color="#FFFFFF"
            onPress={handleLogout}
            accessibilityLabel="Cerrar sesión"
            style={styles.logoutButton}
          />
        </View>
      </Appbar.Header>

      <Tab.Navigator
        screenListeners={{
          tabPress: () => {
            // Reemplazado por selectionAsync() para el toque más leve posible
            Haptics.selectionAsync();
          },
        }}
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: "#6818A5",
          tabBarInactiveTintColor: "#8A7A9E",
          tabBarStyle: {
            backgroundColor: "#FFFFFF",
            height: 68,
            paddingBottom: 10,
            paddingTop: 8,
            borderTopWidth: 1,
            borderTopColor: "rgba(104, 24, 165, 0.08)",
            elevation: 10,
            shadowColor: "#130029",
            shadowOffset: { width: 0, height: -2 },
            shadowOpacity: 0.06,
            shadowRadius: 6,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: "800",
            textAlign: "center",
            letterSpacing: 0.2,
          },
          tabBarIcon: ({ color, focused }) => {
            let iconName;

            if (route.name === "Inicio") {
              iconName = focused ? "view-dashboard" : "view-dashboard-outline";
            } else if (route.name === "Productos") {
              iconName = focused ? "cube" : "cube-outline";
            } else if (route.name === "Solicitudes") {
              iconName = focused
                ? "clipboard-check"
                : "clipboard-check-outline";
            } else if (route.name === "Nivelador") {
              iconName = focused ? "spirit-level" : "cellphone-screenshot";
            } else if (route.name === "Contacto") {
              iconName = focused ? "headset" : "headset-outline";
            }

            return (
              <MaterialCommunityIcons name={iconName} size={24} color={color} />
            );
          },
        })}
      >
        <Tab.Screen name="Inicio" component={InicioScreen} />
        <Tab.Screen name="Productos" component={ProductosScreen} />
        <Tab.Screen name="Solicitudes" component={SolicitudesScreen} />
        <Tab.Screen name="Nivelador" component={ScannerLevelScreen} />
        <Tab.Screen name="Contacto" component={ContactoScreen} />
      </Tab.Navigator>
    </>
  );
}

export default function App() {
  return (
    <PaperProvider theme={theme}>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Login"
          screenOptions={{ headerShown: false }}
        >
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />

          <Stack.Screen name="MainTabs" component={MainTabs} />

          <Stack.Screen name="NuevoProducto" component={NuevoProductoScreen} />
          <Stack.Screen
            name="RegistrarProducto"
            component={NuevoProductoScreen}
          />

          <Stack.Screen
            name="DetalleSolicitud"
            component={DetalleSolicitudScreen}
            options={{ headerShown: true, title: "Detalle de Solicitud" }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#250146",
    elevation: 4,
    height: 84,
    paddingHorizontal: 16,
    justifyContent: "center",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(235, 211, 255, 0.15)",
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    shadowColor: "#130029",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
  },
  headerContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerLeftGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  headerLogo: {
    width: 48,
    height: 48,
    resizeMode: "contain",
  },
  headerTextContainer: {
    justifyContent: "center",
    flex: 1,
    paddingLeft: 4,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontWeight: "900",
    fontSize: 21,
    lineHeight: 25,
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    color: "#EBD3FF",
    fontSize: 10,
    fontWeight: "600",
    opacity: 0.9,
    marginTop: 1,
    letterSpacing: 0.1,
  },
  logoutButton: {
    margin: 0,
  },
});
