export default function WeatherCard({ data }) {
  if (!data || !data.main) return null;

  const icon = data.weather[0].icon;

  return (
    <div className="weather-card">
      <h2>{data.name}</h2>

      {/* 🌤 Weather Icon */}
      <img
        src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
        alt="weather icon"
      />

      <p>🌡 {data.main.temp}°C</p>
      <p>☁ {data.weather[0].main}</p>
      <p>💧 Humidity: {data.main.humidity}%</p>
      <p>💨 Wind: {data.wind.speed} m/s</p>
    </div>
  );
}