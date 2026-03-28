import React, { useEffect, useState } from 'react';
import axios from 'axios';

// Guarda o resultado da API em memória pra não ficar fazendo chamada toda hora
// Expira depois de 10 minutos
const weatherCache = {
  data: null,
  timestamp: 0,
  DURATION: 10 * 60 * 1000
};

export const WeatherInfo = () => {
  const [weather, setWeather] = useState(weatherCache.data);

  useEffect(() => {
    const now = Date.now();

    // Se já tem dado no cache e ainda não expirou, usa ele
    if (weatherCache.data && (now - weatherCache.timestamp < weatherCache.DURATION)) {
      setWeather(weatherCache.data);
      return;
    }

    // Busca o clima atual de Fortaleza (lat/lon do centro da cidade)
    axios.get('https://api.open-meteo.com/v1/forecast?latitude=-3.7172&longitude=-38.5433&current_weather=true')
      .then(res => {
        const data = res.data.current_weather;
        weatherCache.data = data;
        weatherCache.timestamp = now;
        setWeather(data);
      })
      .catch(() => null); // Se falhar, sem drama — só não mostra o widget
  }, []);

  if (!weather) return null;

  const isHot = weather.temperature > 28;

  return (
    <div style={{
      background: 'linear-gradient(45deg, #FF9800, #FF5722)',
      color: '#fff', padding: '15px', borderRadius: '12px',
      marginBottom: '20px', textAlign: 'center', boxShadow: '0 4px 12px rgba(255,152,0,0.3)'
    }}>
      <span style={{ fontSize: '24px' }}>{isHot ? '☀️' : '☁️'}</span>
      <p style={{ margin: '5px 0', fontWeight: 'bold' }}>
        Faz {weather.temperature}°C em Fortaleza!
      </p>
      <p style={{ margin: 0, fontSize: '14px', opacity: 0.9 }}>
        {isHot ? 'Que tal uma bebida bem gelada para refrescar?' : 'Clima agradável para um café ou entrada quente!'}
      </p>
    </div>
  );
};
