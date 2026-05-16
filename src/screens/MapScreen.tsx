import React, { useEffect, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import Mapbox, {
  Camera,
  MapView,
  PointAnnotation,
  UserLocation,
} from '@rnmapbox/maps';
import * as Location from 'expo-location';

import { BIKE_RACKS } from '../constants/bikeRacks';
import { RackMarker } from '../components/RackMarker';

const UC_DAVIS: [number, number] = [-121.7617, 38.5382];
const STYLE_URL = 'mapbox://styles/mapbox/dark-v11';

export function MapScreen() {
  const [locationGranted, setLocationGranted] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert(
          'Location needed',
          'Aggie Rounds uses your location to show nearby bike racks.',
          [{ text: 'OK' }]
        );
        return;
      }

      setLocationGranted(true);
    })();
  }, []);

  return (
    <View style={styles.root}>
      <MapView
        style={styles.map}
        styleURL={STYLE_URL}
        logoEnabled={false}
        attributionEnabled={false}
        compassEnabled
        scaleBarEnabled={false}
      >
        <Camera
          defaultSettings={{
            centerCoordinate: UC_DAVIS,
            zoomLevel: 15,
          }}
        />

        {locationGranted && (
          <UserLocation visible androidRenderMode="compass" />
        )}

        {BIKE_RACKS.map((rack) => (
          <PointAnnotation
            key={rack.id}
            id={rack.id}
            coordinate={rack.coordinates}
            title={rack.name}
          >
            <RackMarker isActive={rack.isActive} />
          </PointAnnotation>
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0d1117',
  },
  map: {
    flex: 1,
  },
});
