import { spacing } from "@/constants/spacing";
import { useLocation } from "@/hooks/useLocation";
import { fetchWeather } from "@/services/weatherApi";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { Image, StyleSheet, View } from "react-native";
import { ActivityIndicator, Card, Text, useTheme } from "react-native-paper";
import BoxView from "../layout/BoxView";

export default function WeatherCard() {
  const theme = useTheme();
  const { latitude, longitude, isLoading: isLocationLoading } = useLocation();

  const {
    data: weather,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["weather", latitude, longitude],
    queryFn: () => {
      if (!latitude || !longitude) return null;
      return fetchWeather(latitude, longitude);
    },
    enabled: !!latitude && !!longitude,
  });

  if (isLocationLoading || isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="small" />
      </View>
    );
  }

  if (isError || !weather) {
    return null;
  }

  const iconUrl = `https://openweathermap.org/img/wn/${weather.icon}@2x.png`;

  return (
    <Card style={styles.card} mode="elevated">
      <Card.Content style={styles.content}>
        <BoxView ai="center" g={spacing.sm}>
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: theme.colors.secondaryContainer },
            ]}
          >
            <Image source={{ uri: iconUrl }} style={styles.icon} />
          </View>
          <Text variant="bodyMedium">{weather.condition}</Text>
        </BoxView>
        <Text variant="displaySmall">{weather.temperature}°C</Text>
        <Text variant="titleMedium">{weather.city}</Text>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: spacing.md,
    borderRadius: 16,
  },
  content: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  iconContainer: {
    borderRadius: 25,
    padding: 2,
  },
  icon: {
    width: 50,
    height: 50,
  },
  loadingContainer: {
    padding: spacing.lg,
    alignItems: "center",
  },
});
