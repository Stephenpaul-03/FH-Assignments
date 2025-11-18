import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  useColorScheme
} from 'react-native';

import Registration from './pages/registeration/main';
import ItemsScreen from './pages/itemScreen/itemScreen';

import Toast from 'react-native-toast-message';
import { toastConfig } from './components/toast';

import { Provider } from 'react-redux';
import { store } from './redux/store';

import Button from './components/button';

export default function App() {
  const [screen, setScreen] = useState<'home' | 'register' | 'items'>('home');
  const scheme = useColorScheme();

  const isDark = scheme === 'dark';
  const bg = isDark ? '#000000' : '#ffffff';
  const barStyle = isDark ? 'light-content' : 'dark-content';

  return (
    <Provider store={store}>
      <SafeAreaView style={[styles.safeArea, { backgroundColor: bg }]}>
        
        <StatusBar
          barStyle={barStyle}
          backgroundColor={bg}
        />

        {screen === 'home' && (
          <View style={styles.container}>
            <Button
              title="Go to Registration"
              onPress={() => setScreen('register')}
              style={{ width: 220 }}
            />
            <Button
              title="Go to Items"
              onPress={() => setScreen('items')}
              style={{ width: 220 }}
            />
          </View>
        )}

        {screen === 'register' && <Registration />}
        {screen === 'items' && <ItemsScreen />}

        <Toast config={toastConfig} />
      </SafeAreaView>
    </Provider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
});
