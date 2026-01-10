import * as Location from "expo-location";
import { useEffect, useState } from "react";

const DEFAULT_COUNTRY = "in";

interface LocationState {
  countryCode: string;
  isLoading: boolean;
  error: string | null;
}

export function useLocation(): LocationState {
  const [state, setState] = useState<LocationState>({
    countryCode: DEFAULT_COUNTRY,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    let isMounted = true;

    const detectLocation = async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();

        if (status !== "granted") {
          if (isMounted) {
            setState({
              countryCode: DEFAULT_COUNTRY,
              isLoading: false,
              error: "Location permission denied",
            });
          }
          return;
        }

        const location = await Location.getCurrentPositionAsync({});
        const [geocode] = await Location.reverseGeocodeAsync({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        });

        if (isMounted) {
          const countryCode =
            geocode?.isoCountryCode?.toLowerCase() || DEFAULT_COUNTRY;
          setState({
            countryCode,
            isLoading: false,
            error: null,
          });
        }
      } catch (error) {
        if (isMounted) {
          setState({
            countryCode: DEFAULT_COUNTRY,
            isLoading: false,
            error:
              error instanceof Error
                ? error.message
                : "Location detection failed",
          });
        }
      }
    };

    detectLocation();

    return () => {
      isMounted = false;
    };
  }, []);

  return state;
}
