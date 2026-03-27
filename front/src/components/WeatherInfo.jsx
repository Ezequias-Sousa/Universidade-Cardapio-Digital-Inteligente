import { useEffect, useState } from 'react';
import axios from 'axios';

export const WeatherInfo = () => {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    // API pública gratuita (exemplificativo)
    axios.get('https://api.open-meteo.com/v1/forecast?latitude=-3.7172&longitude=-38.5433&current_weather=true')
      .then(res => setWeather(res.data.current_weather))
      .catch(() => null);
  }, []);

  if (!weather) return null;

  const isHot = weather.temperature > 28;

  return (
    <div style={{
      background: 'linear-gradient(45deg, #FF9800, #FF5722)',
      color: '#fff', padding: '15px', borderRadius: '12px',
      marginBottom: '20px', textAlign: 'center'
    }}>
      <span style={{ fontSize: '24px' }}>{isHot ? '☀️' : '☁️'}</span>
      <p style={{ margin: '5px 0', fontWeight: 'bold' }}>
        Faz {weather.temperature}°C em Fortaleza!
      </p>
      <p style={{ margin: 0, fontSize: '14px' }}>
        {isHot ? 'Que tal uma bebida bem gelada para refrescar?' : 'Clima agradável para um café ou entrada quente!'}
      </p>
    </div>
  );
};
