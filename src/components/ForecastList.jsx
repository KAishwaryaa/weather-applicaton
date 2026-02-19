export default function ForecastList({ forecast }) {
    if (!forecast || !forecast.list || forecast.list.length === 0) {
        return (
            <div className="glass-card" style={{ padding: '1rem', textAlign: 'center', marginTop: '1rem' }}>
                <p style={{ color: 'var(--text-secondary)' }}>Forecast data not available with current plan.</p>
            </div>
        );
    }

    // Filter for one reading per day (e.g., noon) or next 5 days
    const dailyForecast = forecast.list.length > 5 ? forecast.list.filter((item) => item.dt_txt.includes('12:00:00')).slice(0, 5) : forecast.list;

    return (
        <div>
            <h3 style={{ marginBottom: '1rem' }}>5-Day Forecast</h3>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: '1rem'
            }}>
                {dailyForecast.map((day) => (
                    <div key={day.dt} className="glass-card" style={{ padding: '1rem', textAlign: 'center', minWidth: '120px' }}>
                        <p style={{ color: 'var(--text-secondary)' }}>
                            {new Date(day.dt * 1000).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                        </p>
                        <img
                            src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                            alt={day.weather[0].description}
                            style={{ width: '60px', height: '60px' }}
                        />
                        <p style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '0.5rem 0' }}>
                            {Math.round(day.main.temp)}°
                        </p>
                        <p style={{ fontSize: '0.9rem', textTransform: 'capitalize' }}>
                            {day.weather[0].description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
