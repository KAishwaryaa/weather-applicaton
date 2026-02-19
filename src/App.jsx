import { useState, useEffect } from 'react';
import { Search, Loader2 } from 'lucide-react';
import WeatherCard from './components/WeatherCard';
import ForecastList from './components/ForecastList';
import HistoryPanel from './components/HistoryPanel';
import { weatherService } from './services/weatherService';
import './styles/global.css';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const savedHistory = JSON.parse(localStorage.getItem('weather-history') || '[]');
    setHistory(savedHistory);
  }, []);

  const handleSearch = async (queryCity) => {
    const searchTerm = queryCity || city;
    if (!searchTerm.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const weatherData = await weatherService.getWeather(searchTerm);
      const forecastData = await weatherService.getForecast(searchTerm);

      setWeather(weatherData);
      setForecast(forecastData);

      // Update History
      const newEntry = { name: weatherData.name, timestamp: Date.now() };
      const updatedHistory = [newEntry, ...history.filter(h => h.name !== weatherData.name)].slice(0, 5);
      setHistory(updatedHistory);
      localStorage.setItem('weather-history', JSON.stringify(updatedHistory));

    } catch (err) {
      console.error(err);
      setError(err.message || err.response?.data?.message || 'Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('weather-history');
  };

  const getBackgroundClass = () => {
    if (!weather) return 'bg-default';
    const desc = weather.weather[0].description.toLowerCase();

    if (desc.includes('sun') || desc.includes('clear')) return 'bg-sunny';
    if (desc.includes('cloud') || desc.includes('overcast')) return 'bg-cloudy';
    if (desc.includes('rain') || desc.includes('drizzle') || desc.includes('shower')) return 'bg-rainy';
    if (desc.includes('snow') || desc.includes('ice') || desc.includes('blizzard')) return 'bg-snowy';
    if (desc.includes('thunder') || desc.includes('storm')) return 'bg-stormy';
    if (desc.includes('mist') || desc.includes('fog') || desc.includes('haze')) return 'bg-mist';

    return 'bg-default';
  };

  return (
    <div className={`app-container ${getBackgroundClass()}`}>
      <div className="main-content">
        <header>
          <h1 className="text-gradient">Weather Dashboard</h1>
        </header>

        <div className="search-bar">
          <input
            type="text"
            className="search-input"
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button className="search-button" onClick={() => handleSearch()}>
            {loading ? <Loader2 className="animate-spin" /> : <Search />}
            Search
          </button>
        </div>

        {error && (
          <div className="glass-card" style={{ borderLeft: '4px solid #ff4b4b' }}>
            {error}
          </div>
        )}

        {weather && <WeatherCard weather={weather} />}
        {forecast && <ForecastList forecast={forecast} />}
      </div>

      <HistoryPanel history={history} onSelect={handleSearch} onClear={clearHistory} />
    </div>
  );
}

export default App;
