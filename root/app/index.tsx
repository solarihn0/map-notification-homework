import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";
import * as Location from "expo-location";
import * as Notifications from "expo-notifications";
import { events } from "../data/events";

const notifiedEvents = new Set();

export default function Home() {
  const router = useRouter();

  async function requestLocationPermission() {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      alert("Permission denied");
      return;
    }

    startLocationTracking();
  }

  function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371e3;
    const φ1 = (lat1 * Math.PI) / 180;
    const φ2 = (lat2 * Math.PI) / 180;
    const Δφ = ((lat2 - lat1) * Math.PI) / 180;
    const Δλ = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
      Math.cos(φ1) *
        Math.cos(φ2) *
        Math.sin(Δλ / 2) *
        Math.sin(Δλ / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  }

  async function startLocationTracking() {
    await Location.watchPositionAsync(
      {
        accuracy: Location.Accuracy.High,
        distanceInterval: 5,
      },
      async (location) => {
        const { latitude, longitude } = location.coords;

        events.forEach(async (event) => {
          const distance = calculateDistance(
            latitude,
            longitude,
            event.latitude,
            event.longitude
          );

          if (distance < 100 && !notifiedEvents.has(event.id)) {
            notifiedEvents.add(event.id);

            await Notifications.scheduleNotificationAsync({
              content: {
                title: event.title,
                body: event.description,
                data: { eventId: event.id },
              },
              trigger: null,
            });
          }
        });
      }
    );
  }

  return (
    <View style={{ padding: 40 }}>
      <Text>Welcome to Campus Events!</Text>

      <Button
        title="Request Location Permission"
        onPress={requestLocationPermission}
      />

      <Button
        title="View Campus Map"
        onPress={() => router.push("/map")}
      />
    </View>
  );
}