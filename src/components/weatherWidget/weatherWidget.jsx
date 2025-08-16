import React from "react";
import { useState } from "react";

const WeatherWidget = () => {
  const [city, setCity] = useState("");
  const [temperature, setTemperature] = useState("");
  const [feelsLike, setFeelsLike] = useState("");
  const [humidity, setHumidity] = useState("");
  const [pressure, setPressure] = useState("");

  const API_KEY = "5d66b8da3b55de16f8dbfa60ac079269";

  function toCelsius(n) {
    const result = Math.round(Number(n) - 273.15);
    return result;
  }

  function toMmHg(a) {
    const resultPressure = Math.round(a * 0.750062);
    return resultPressure;
  }

  function handleWeather() {
    // https://api.openweathermap.org/data/2.5/weather?q=London&appid={API key}
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`
    ).then((res) => {
      const data = res.json().then((json) => {
        setTemperature(toCelsius(json.main.temp));
        setHumidity(json.main.humidity);
        setFeelsLike(toCelsius(json.main.feels_like));
        setPressure(toMmHg(json.main.pressure));
      });
      if (res.status !== 200) {
        alert("Ошибка");
      }
      console.log(data);
    });
  }
  return (
    <div className="flex flex-col items-center gap-6 p-7 md:flex-row md:gap-8 rounded-2xl">
      <div>
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          type="text"
        />
        <button onClick={handleWeather}>Показать погоду</button>
      </div>
      <div>
        <p>Погода: {temperature}</p>
        <p>Влажность: {humidity}</p>
        <p>Ощущается как: {feelsLike}</p>
        <p>Давление: {pressure}</p>
      </div>
    </div>
  );
};

export default WeatherWidget;
