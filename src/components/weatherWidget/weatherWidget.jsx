import React from "react";
import { useState } from "react";

const WeatherWidget = () => {
  const [city, setCity] = useState("");
  const [resCity, setResCity] = useState("");
  const [county, setCountry] = useState("");
  const [temperature, setTemperature] = useState("");
  const [feelsLike, setFeelsLike] = useState("");
  const [weatherDescription, setWeatherDescription] = useState("");
  const [weatherIcon, setWeatherIcon] = useState("");
  const weatherStyles = {
    "01d":
      "bg-gradient-to-b from-blue-200 via-blue-300 to-blue-400 text-gray-800", // ясно, день
    "01n":
      "bg-gradient-to-b from-indigo-800 via-indigo-900 to-blue-900 text-gray-200", // ясно, ночь

    "02d":
      "bg-gradient-to-b from-blue-100 via-blue-200 to-gray-200 text-gray-700", // немного облаков, день
    "02n":
      "bg-gradient-to-b from-gray-700 via-gray-800 to-indigo-900 text-gray-200", // немного облаков, ночь

    "03d":
      "bg-gradient-to-b from-gray-200 via-gray-300 to-gray-400 text-gray-700", // облачно, день
    "03n":
      "bg-gradient-to-b from-gray-600 via-gray-700 to-gray-800 text-gray-200", // облачно, ночь

    "04d":
      "bg-gradient-to-b from-gray-300 via-gray-400 to-gray-500 text-gray-800", // пасмурно, день
    "04n":
      "bg-gradient-to-b from-gray-700 via-gray-800 to-gray-900 text-gray-200", // пасмурно, ночь

    "09d":
      "bg-gradient-to-b from-blue-300 via-blue-400 to-blue-500 text-gray-800", // дождь, день
    "09n":
      "bg-gradient-to-b from-blue-700 via-blue-800 to-indigo-900 text-gray-200", // дождь, ночь

    "10d":
      "bg-gradient-to-b from-sky-300 via-blue-400 to-blue-500 text-gray-800", // ливень, день
    "10n":
      "bg-gradient-to-b from-indigo-800 via-blue-900 to-gray-900 text-gray-200", // ливень, ночь

    "11d":
      "bg-gradient-to-b from-purple-200 via-purple-300 to-blue-400 text-gray-800", // гроза, день
    "11n":
      "bg-gradient-to-b from-purple-700 via-indigo-800 to-indigo-900 text-gray-200", // гроза, ночь

    "13d":
      "bg-gradient-to-b from-blue-100 via-blue-200 to-blue-300 text-gray-800", // снег, день
    "13n":
      "bg-gradient-to-b from-blue-600 via-blue-700 to-indigo-800 text-white", // снег, ночь

    "50d":
      "bg-gradient-to-b from-gray-100 via-gray-200 to-gray-300 text-gray-700", // туман, день
    "50n":
      "bg-gradient-to-b from-gray-500 via-gray-600 to-gray-700 text-gray-200", // туман, ночь
  };

  const [humidity, setHumidity] = useState("");
  const [pressure, setPressure] = useState("");
  const [windSpeed, setWindSpeed] = useState("");
  const [windDeg, setWindDeg] = useState("");
  const [clouds, setClouds] = useState("");
  const [visibility, setVisibility] = useState("");
  const [sunrise, setSunrise] = useState("");
  const [sunset, setSunset] = useState("");
  const [dt, setDt] = useState("");

  const API_KEY = "5d66b8da3b55de16f8dbfa60ac079269";

  function toCelsius(n) {
    const result = Math.round(Number(n) - 273.15) + " °C";
    return result;
  }

  function toMmHg(a) {
    const resultPressure = Math.round(a * 0.750062) + " мм.рт.ст";
    return resultPressure;
  }

  function toKm(b) {
    const resultDist = b / 1000 + " км";
    return resultDist;
  }

  function handleWeather() {
    // https://api.openweathermap.org/data/2.5/weather?q=London&appid={API key}
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&lang=ru`
    ).then((res) => {
      const data = res.json().then((json) => {
        setResCity(json.name);
        setCountry(json.sys.country);
        setTemperature(toCelsius(json.main.temp));
        setFeelsLike(toCelsius(json.main.feels_like));
        setWeatherDescription(json.weather[0].description);
        setWeatherIcon(json.weather[0].icon);
        setHumidity(json.main.humidity + " %");
        setPressure(toMmHg(json.main.pressure));
        setWindSpeed(json.wind.speed + " м/с");
        setWindDeg(json.wind.deg);
        setClouds(json.clouds.all + " %");
        setVisibility(toKm(json.visibility));
        setSunrise(json.sys.sunrise);
        setSunset(json.sys.sunset);
        setDt(json.dt);
      });
      if (res.status !== 200) {
        alert("Ошибка");
      }
      console.log(data);
    });
  }
  return (
    <div
      className={`mx-auto p-6 rounded-2xl shadow-lg ${
        weatherStyles[weatherIcon] || "bg-gray-200"
      }`}
    >
      <div className="flex flex-col">
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          type="text"
        />
        <button
          className="w-full rounded-full py-2 text-white font-bold 
bg-white/20 backdrop-blur-md border border-white/30 
hover:bg-white/30 transition mt-2"
          onClick={handleWeather}
        >
          Показать погоду
        </button>
      </div>
      <div className="flex justify-center items-center">
        <div>
          <h2 className="text-2xl font-bold">
            {resCity}, {county}
          </h2>
          <p className="text-6xl font-semibold"> {temperature}</p>
          <p className="mt-2 text-gray-960">Ощущается как: {feelsLike}</p>
        </div>
        <div className="flex flex-col items-center">
          <img
            src={`https://openweathermap.org/img/wn/${weatherIcon}@2x.png`}
            alt={weatherDescription}
            className="w-20 h-20 mt-7 ml-4"
          />
          <p className="capitalize ml-4">{weatherDescription}</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="bg-white/5 rounded-2xl shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-sm border border-white/15">
          <p>Влажность: {humidity}</p>
          <p>Давление: {pressure}</p>
        </div>
        <div className="bg-white/5 rounded-2xl shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-sm border border-white/15">
          <p>Скорость ветра: {windSpeed}</p>
          <p>Направление ветра: {windDeg}</p>
        </div>
        <div className="bg-white/5 rounded-2xl shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-sm border border-white/15">
          <p>Облачность: {clouds}</p>
          <p>Видимость: {visibility}</p>
        </div>
        <div className="bg-white/5 rounded-2xl shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-sm border border-white/15">
          <p>Восход: {sunrise}</p>
          <p>Закат: {sunset}</p>
        </div>
      </div>
      <p className="mt-3 font-extralight">Обновлено {dt} мин назад</p>
    </div>
  );
};

export default WeatherWidget;
