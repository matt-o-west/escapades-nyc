// app/components/WeatherWidget.tsx

import { useState, useEffect } from 'react'
import { getCurrentWeather, type Weather } from '@/api/api'

export function WeatherWidget() {
  const [weather, setWeather] = useState<Weather | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    getCurrentWeather('New York', 'NY')
      .then((data) => {
        setWeather(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error('Weather error:', err)
        setError('Failed to load weather')
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="weather-widget loading">
        <p>Loading weather...</p>
      </div>
    )
  }

  if (error || !weather) {
    return (
      <div className="weather-widget error">
        <p>Weather unavailable</p>
      </div>
    )
  }

  return (
    <div className="weather-widget">
      <div className="weather-header">
        <h3>{weather.location} Weather</h3>
      </div>
      <div className="weather-current">
        <img
          src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
          alt={weather.description}
          className="weather-icon"
        />
        <div className="weather-info">
          <div className="temperature">{weather.temperature}°F</div>
          <div className="description">{weather.description}</div>
        </div>
      </div>
      <div className="weather-details">
        <div className="detail">
          <span className="label">Feels like:</span>
          <span className="value">{weather.feels_like}°F</span>
        </div>
        <div className="detail">
          <span className="label">Humidity:</span>
          <span className="value">{weather.humidity}%</span>
        </div>
        <div className="detail">
          <span className="label">Wind:</span>
          <span className="value">{weather.wind_speed} mph</span>
        </div>
      </div>
    </div>
  )
}
