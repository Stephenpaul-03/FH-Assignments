import React from 'react';
import { StatusBar } from 'react-native';
import {
  NavigationContainer,
  DefaultTheme,
  Theme as NavTheme,
} from '@react-navigation/native';
import {
  createStackNavigator,
  StackCardInterpolationProps,
} from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';

import { useTheme } from './src/utils/usetheme';
import { store } from './src/redux/store';

import DashboardScreen from './src/screens/dashboard/dashboardScreen';
import BuilderScreen from './src/screens/builder/builderScreen';
import { Promotion } from './src/types/types';
import Toast from 'react-native-toast-message';
import { toastConfig } from './src/components/toast';


// -------------------------------------------------------------
// 1. Define your typed navigation routes
// -------------------------------------------------------------
export type RootStackParamList = {
  Dashboard: undefined;
  Builder: { promo?: Promotion } | undefined;
};


// Create typed Stack
const Stack = createStackNavigator<RootStackParamList>();


// -------------------------------------------------------------
// 2. Main App Navigator
// -------------------------------------------------------------
function AppNavigator() {
  const { theme, isDark } = useTheme();

  // -------------------------------------------------------------
  // Fix: NavigationContainer expects a "Theme" that includes fonts
  // -------------------------------------------------------------
  const customTheme: NavTheme = {
    dark: isDark,
    colors: {
      ...DefaultTheme.colors,
      background: theme.background,
      card: theme.background,
      text: theme.text,
      border: theme.border,
      primary: theme.accent,
      notification: DefaultTheme.colors.notification, // required
    },
    fonts: DefaultTheme.fonts, // <--- missing from your original
  };

  return (
    <NavigationContainer theme={customTheme}>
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
          cardStyleInterpolator: ({ current }: StackCardInterpolationProps) => ({
            cardStyle: {
              opacity: current.progress,
              backgroundColor: theme.background,
            },
          }),
        }}
      >
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
        <Stack.Screen name="Builder" component={BuilderScreen} />
        
      </Stack.Navigator>
      <Toast config={toastConfig} />
    </NavigationContainer>
  );
}



// -------------------------------------------------------------
// 3. Export App
// -------------------------------------------------------------
export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <AppNavigator />
      </SafeAreaProvider>
    </Provider>
  );
}
