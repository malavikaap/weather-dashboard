import axios from "axios";

const API_URL = "https://api.openweathermap.org/data/2.5/weather";
const FORECAST_URL = "https://api.openweathermap.org/data/2.5/forecast";

export const getWeatherData = async (city) => {
  const res = await axios.get(API_URL, {
    params: {
      q: city,
      units: "metric",
      appid: import.meta.env.VITE_WEATHER_API_KEY,
    },
  });
  return res.data;
};

export const getForecastData = async (city) => {
  const res = await axios.get(FORECAST_URL, {
    params: {
      q: city,
      units: "metric",
      appid: import.meta.env.VITE_WEATHER_API_KEY,
    },
  });
  return res.data;
};
