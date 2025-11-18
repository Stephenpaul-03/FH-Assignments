import React from 'react';
import Registration from './pages/registeration/main';
import Toast from 'react-native-toast-message';
import { toastConfig } from './components/toast';

export default function App() {
  return (
    <>
      <Registration />
      <Toast config={toastConfig}/>
    </>
  );
}
