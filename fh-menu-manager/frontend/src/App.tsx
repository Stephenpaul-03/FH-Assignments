import React from 'react';
import { StatusBar, Platform } from 'react-native';
import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
} from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import type { StackCardInterpolationProps } from '@react-navigation/stack';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import MenuScreen from './screens/menu/menuScreen';
import BasketScreen from './screens/basket/basketScreen';
import Toast from 'react-native-toast-message';
import { toastConfig } from './components/toast';
import { useTheme } from './utils/usetheme';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const Stack = createStackNavigator();

export default function App() {
  const { theme, isDark } = useTheme();

  return (
    <Provider store={store}>
      <SafeAreaProvider>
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
            initialRouteName="Menu"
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
            <Stack.Screen
              name="Menu"
              component={MenuScreen}
            />
            <Stack.Screen 
              name="Basket" 
              component={BasketScreen}
            />
          </Stack.Navigator>
          <Toast config={toastConfig} />
        </NavigationContainer>
      </SafeAreaProvider>
    </Provider>
  );
}