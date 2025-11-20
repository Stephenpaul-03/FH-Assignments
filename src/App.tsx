import React from "react";
import { StatusBar } from "react-native";

import { NavigationContainer, DefaultTheme, DarkTheme } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import { Provider } from "react-redux";
import { store } from "./redux/store";

import HomeScreen from "./pages/homescreen";
import Registration from "./pages/formScreen/main";
import ItemsScreen from "./pages/itemScreen/itemScreen";
import StashScreen from "./pages/stashScreen/stashScreen";

import Toast from "react-native-toast-message";
import { toastConfig } from "./components/toast";

import { useTheme } from "./utils/usetheme";

const Stack = createStackNavigator();

export default function App() {
  const { theme, isDark } = useTheme();
  const navTheme = {
    ... (isDark ? DarkTheme : DefaultTheme),
    colors: {
      ... (isDark ? DarkTheme.colors : DefaultTheme.colors),
      background: theme.background,
      text: theme.text,
      border: theme.border,
      primary: theme.accent,
    },
  };

  return (
    <Provider store={store}>
      <NavigationContainer theme={navTheme}>
        <StatusBar
          barStyle={isDark ? "light-content" : "dark-content"}
          backgroundColor={theme.background}
        />

        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            cardStyle: { backgroundColor: theme.background },
          }}
        >
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Forms" component={Registration} />
          <Stack.Screen name="Items" component={ItemsScreen} />
          <Stack.Screen name="Stash" component={StashScreen} />
        </Stack.Navigator>

        <Toast config={toastConfig} />
      </NavigationContainer>
    </Provider>
  );
}
