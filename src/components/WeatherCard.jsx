import React from 'react';

const WeatherCard = ({ weather }) => {
  return (
    <div className="weather-card">
      <h2 className="city-name">{weather.city}</h2>
      <div className="temperature">{Math.round(weather.temperature)}°C</div>
      <p className="description">{weather.description}</p>
      <div className="details">
        <p>Feels like: <strong>{Math.round(weather.feelsLike)}°C</strong></p>
        <p>Humidity: <strong>{weather.humidity}%</strong></p>
        <p>Wind Speed: <strong>{weather.windSpeed} km/h</strong></p>
      </div>
    </div>
  );
};

export default WeatherCard;