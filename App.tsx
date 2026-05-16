import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Constants from 'expo-constants';
import Mapbox from '@rnmapbox/maps';

import { TabNavigator } from './src/navigation/TabNavigator';

Mapbox.setAccessToken(Constants.expoConfig?.extra?.mapboxPublicToken ?? '');

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <TabNavigator />
    </SafeAreaProvider>
  );
}
