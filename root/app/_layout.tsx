import { Stack, useRouter } from "expo-router";
import * as Notifications from "expo-notifications";
import { useEffect } from "react";

export default function Layout() {
  const router = useRouter();

  useEffect(() => {
    const subscription =
      Notifications.addNotificationResponseReceivedListener(
        (response) => {
          const data = response.notification.request.content.data;

          if (data?.eventId) {
            router.push({
              pathname: "/map",
              params: { eventId: data.eventId },
            });
          }
        }
      );

    return () => subscription.remove();
  }, []);

  return <Stack />;
}