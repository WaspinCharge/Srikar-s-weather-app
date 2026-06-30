import React, { useState } from "react";
import axios from "axios";
import {
  WiDaySunny,
  WiCloudy,
  WiRain,
  WiThunderstorm,
  WiSnow,
  WiDust,
} from "react-icons/wi";
import "./index.css";

function App() {
  const [data, setData] = useState();
  const [location, setLocation] = useState("");
  const [theme, setTheme] = useState("dark");
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&units=metric&appid=0031afd15954e83e8a834937de2c6fd0`;
  const getWeatherIcon = (mainCondition) => {
    switch (mainCondition) {
      case "Clear":
        return <WiDaySunny className="weather-icon" size={90} />;
      case "Clouds":
        return <WiCloudy className="weather-icon" size={90} />;
      case "Rain":
      case "Drizzle":
        return <WiRain className="weather-icon" size={90} />;
      case "Thunderstorm":
        return <WiThunderstorm className="weather-icon" size={90} />;
      case "Snow":
        return <WiSnow className="weather-icon" size={90} />;
      default:
        return <WiDust className="weather-icon" size={90} />; // Mist, Haze, Smoke, etc.
    }
  };
  const searchLocation = (event) => {
    if (event.key === "Enter") {
      axios.get(url).then((response) => {
        setData(response.data);
        console.log(response.data);
      });
      setLocation("");
    }
  };
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"));
  };
  return (
    <div className={`app ${theme}`}>
      <button className={`theme-toggle ${theme}`} onClick={toggleTheme}>
        {theme === "dark" ? "Light Mode" : "Dark mode"}
      </button>
      <div className="search">
        <input
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          onKeyUp={searchLocation}
          placeholder="Enter Location"
          type="text"
        />
      </div>
      <div className="container">
        <div className="top">
          <div className="location">
            <p>{data?.name}°C</p>
          </div>
          <div className="temp">
            <h1>{Math.round(data?.main.temp)}°C</h1>
            <div className="icon-container">
              {getWeatherIcon(data?.weather[0].main)}
            </div>
          </div>

          <div className="description">
            <p className="bold">{data?.weather[0].main}</p>
          </div>
        </div>
        <div className="bottom">
          <div className="feels">
            <p className="bold">{Math.round(data?.main.feels_like)}°C </p>
            <p>Feels Like</p>
          </div>
          <div className="humidity">
            <p className="bold">{data?.main.humidity}%</p>
            <p>Humidity</p>
          </div>
          <div className="wind">
            <p className="bold">{data?.wind.speed}MPH</p>
            <p>Wind</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
