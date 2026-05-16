import { ExpoConfig } from 'expo/config';

const config: ExpoConfig = {
  name: 'Aggie Rounds',
  slug: 'aggie-rounds',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'dark',
  newArchEnabled: true,
  splash: {
    image: './assets/splash-icon.png',
    resizeMode: 'contain',
    backgroundColor: '#0d1117',
  },
  ios: {
    supportsTablet: false,
    bundleIdentifier: 'com.gabrielvenezia.aggierounds',
    infoPlist: {
      NSLocationWhenInUseUsageDescription:
        'Aggie Rounds shows nearby bike racks on the map.',
      NSLocationAlwaysAndWhenInUseUsageDescription:
        'Aggie Rounds shows nearby bike racks on the map.',
    },
  },
  android: {
    adaptiveIcon: {
      foregroundImage: './assets/adaptive-icon.png',
      backgroundColor: '#0d1117',
    },
    package: 'com.gabrielvenezia.aggierounds',
    permissions: [
      'android.permission.ACCESS_FINE_LOCATION',
      'android.permission.ACCESS_COARSE_LOCATION',
    ],
    edgeToEdgeEnabled: true,
    predictiveBackGestureEnabled: false,
  },
  web: { favicon: './assets/favicon.png' },
  plugins: ['expo-location', '@rnmapbox/maps'],
  extra: {
    mapboxPublicToken: process.env.MAPBOX_PUBLIC_TOKEN ?? '',
  },
};

export default { expo: config };
