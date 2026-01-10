import axios from "axios";

const API_KEY = process.env.EXPO_PUBLIC_WEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/3.0/onecall";

export interface WeatherData {
  temperature: number;
  condition: string;
  icon: string;
  city: string;
}

interface OpenWeatherResponse {
  main: {
    temp: number;
  };
  weather: {
    main: string;
    icon: string;
  }[];
  name: string;
}

export const fetchWeather = async (
  lat: number,
  lon: number
): Promise<WeatherData> => {
  try {
    const response = await axios.get<OpenWeatherResponse>(
      `${BASE_URL}?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
    );

    const { main, weather, name } = response.data;

    return {
      temperature: Math.round(main.temp),
      condition: weather[0].main,
      icon: weather[0].icon,
      city: name,
    };
  } catch (error) {
    console.error("Error fetching weather:", error);
    throw error;
  }
};
