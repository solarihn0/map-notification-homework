import { View, StyleSheet, Button } from "react-native";
import MapView, { Marker, Callout } from "react-native-maps";
import { useRef, useEffect } from "react";
import { useLocalSearchParams } from "expo-router";
import { events } from "../data/events";

export default function MapScreen() {
  const mapRef = useRef<MapView>(null);
  const params = useLocalSearchParams();

  useEffect(() => {
    if (params.eventId) {
      const event = events.find((e) => e.id === params.eventId);

      if (event) {
        mapRef.current?.animateToRegion({
          latitude: event.latitude,
          longitude: event.longitude,
          latitudeDelta: 0.005,
          longitudeDelta: 0.005,
        });
      }
    }
  }, [params.eventId]);

  function fitAllEvents() {
    mapRef.current?.fitToCoordinates(
      events.map((event) => ({
        latitude: event.latitude,
        longitude: event.longitude,
      })),
      {
        edgePadding: { top: 100, right: 100, bottom: 100, left: 100 },
        animated: true,
      }
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <MapView
        ref={mapRef}
        style={StyleSheet.absoluteFillObject}
        showsUserLocation={true}
        initialRegion={{
          latitude: 32.783,
          longitude: -79.937,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
      >
        {events.map((event) => (
          <Marker
            key={event.id}
            coordinate={{
              latitude: event.latitude,
              longitude: event.longitude,
            }}
          >
            <Callout tooltip={true}>
              <View>
                <Button title={event.title} onPress={() => {}} />
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>

      <View style={styles.button}>
        <Button title="Fit All Events" onPress={fitAllEvents} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    position: "absolute",
    bottom: 40,
    right: 20,
  },
});