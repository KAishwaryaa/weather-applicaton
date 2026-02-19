import axios from 'axios';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
// Note: Weatherstack free tier only supports HTTP
const BASE_URL = import.meta.env.VITE_WEATHER_API_BASE_URL;

const apiClient = axios.create({
    baseURL: BASE_URL,
    params: {
        access_key: API_KEY, // Weatherstack uses 'access_key'
        // units: 'm', // 'm' for metric is default-ish but let's be explicit if needed. Weatherstack uses 'm' for metric.
    },
});

export const weatherService = {
    getWeather: async (city) => {
        // Weatherstack endpoint: /current
        const response = await apiClient.get('current', {
            params: { query: city }, // Weatherstack uses 'query' instead of 'q'
        });

        // Check for API errors (Weatherstack returns 200 even on error sometimes, with success: false)
        if (response.data.success === false) {
            throw new Error(response.data.error.info);
        }

        // Transform Data to match OpenWeatherMap structure (to reuse UI)
        const data = response.data;
        return {
            name: data.location.name,
            localtime: data.location.localtime,
            sys: { country: data.location.country },
            main: {
                temp: data.current.temperature,
                humidity: data.current.humidity,
                feels_like: data.current.feelslike,
                pressure: data.current.pressure
            },
            weather: [
                {
                    description: data.current.weather_descriptions[0],
                    icon: data.current.weather_icons[0] // Full URL
                }
            ],
            wind: { speed: data.current.wind_speed } // km/h
        };
    },

    getForecast: async (city) => {
        // Weatherstack Forecast is often PAID feature. 
        // We try to fetch it, but if it fails or returns restricted, we handle it.
        // Endpoint: /forecast
        try {
            const response = await apiClient.get('forecast', {
                params: { query: city, forecast_days: 5 },
            });

            if (response.data.success === false) {
                console.warn("Forecast API error:", response.data.error.info);
                return null; // Return null if not available
            }

            // Transform Forecast Data
            // Weatherstack forecast structure is very different.
            // It returns keys by date "2023-01-01": { ... }
            // We need to map it to a list array for our List component.

            const forecastObj = response.data.forecast || {};
            const list = Object.keys(forecastObj).map(date => {
                const day = forecastObj[date];
                return {
                    dt: new Date(date).getTime() / 1000,
                    dt_txt: date + " 12:00:00", // Fake time for compatibility
                    main: {
                        temp: day.avgtemp, // or day.maxtemp
                    },
                    weather: [
                        {
                            description: "N/A", // Weatherstack forecast summary is hard to get efficiently per day sometimes without iterating hours
                            icon: "" // No easy daily icon summary in some plans, but let's see. 
                        }
                    ]
                };
            });

            return { list };

        } catch (e) {
            console.warn("Forecast fetch failed (likely plan restriction)", e);
            return null;
        }
    },

    getWeatherByCoords: async (lat, lon) => {
        const query = `${lat},${lon}`;
        return weatherService.getWeather(query);
    },

    getForecastByCoords: async (lat, lon) => {
        const query = `${lat},${lon}`;
        return weatherService.getForecast(query);
    }
};
