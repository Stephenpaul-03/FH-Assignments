import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import type { StackCardInterpolationProps } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useTheme } from './src/utils/usetheme';

import DashboardScreen from './src/screens/dashboard/dashboardScreen';
import { Provider } from 'react-redux';
import { store } from './src/redux/store';
// import BuilderScreen from "./screens/builder/builderScreen";

const Stack = createStackNavigator();

function AppNavigator() {
  const { theme, isDark } = useTheme();

  return (
    <NavigationContainer
      theme={{
        dark: isDark,
        colors: {
          ...DefaultTheme.colors,
          background: theme.background,
          card: theme.background,
          text: theme.text,
          border: theme.border,
          primary: theme.accent,
        },
      }}
    >
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle={isDark ? 'light-content' : 'dark-content'}
      />

      <Stack.Navigator
        initialRouteName="Dashboard"
        screenOptions={{
          headerShown: false,
          cardStyle: { backgroundColor: theme.background },
          animation: 'fade',
          cardStyleInterpolator: ({
            current,
          }: StackCardInterpolationProps) => ({
            cardStyle: {
              opacity: current.progress,
              backgroundColor: theme.background,
            },
          }),
        }}
      >
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
        {/* <Stack.Screen name="Builder" component={BuilderScreen} /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <Provider store={store}>
    <SafeAreaProvider>
      <AppNavigator />
    </SafeAreaProvider>
    </Provider>
  );
}
