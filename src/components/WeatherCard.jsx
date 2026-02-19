import { Cloud, Droplets, Wind, Thermometer } from 'lucide-react';

export default function WeatherCard({ weather }) {
    if (!weather) return null;

    const { main, weather: details, wind, name, sys } = weather;
    const current = details[0];
    const isUrl = current.icon.startsWith('http');
    const iconUrl = isUrl ? current.icon : `https://openweathermap.org/img/wn/${current.icon}@4x.png`;

    return (
        <div className="glass-card fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div>
                    <div>
                        <h2 style={{ fontSize: '2rem' }}>{name}, {sys.country}</h2>
                        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>
                            {weather.localtime ? `Local Time: ${weather.localtime}` : new Date().toLocaleDateString()}
                        </p>
                    </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                    {/* Icon placeholder or dynamic icon */}
                </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <img src={iconUrl} alt={current.description} style={{ width: '100px', height: '100px' }} />
                    <div>
                        <div style={{ fontSize: '4rem', fontWeight: 'bold' }}>
                            {Math.round(main.temp)}°
                        </div>
                        <div style={{ fontSize: '1.5rem', textTransform: 'capitalize' }}>
                            {current.description}
                        </div>
                    </div>
                </div>

                <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '1rem', marginLeft: 'auto' }}>
                    <div className="detail-item" style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '15px' }}>
                        <Droplets size={24} style={{ color: '#4facfe' }} />
                        <div>
                            <p style={{ margin: '5px 0 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Humidity</p>
                            <p style={{ margin: 0, fontWeight: 'bold' }}>{main.humidity}%</p>
                        </div>
                    </div>
                    <div className="detail-item" style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '15px' }}>
                        <Wind size={24} style={{ color: '#00f2fe' }} />
                        <div>
                            <p style={{ margin: '5px 0 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Wind</p>
                            <p style={{ margin: 0, fontWeight: 'bold' }}>{wind.speed} m/s</p>
                        </div>
                    </div>
                    <div className="detail-item" style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '15px' }}>
                        <Thermometer size={24} style={{ color: '#fa709a' }} />
                        <div>
                            <p style={{ margin: '5px 0 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Feels Like</p>
                            <p style={{ margin: 0, fontWeight: 'bold' }}>{Math.round(main.feels_like)}°</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
