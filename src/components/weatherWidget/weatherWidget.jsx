import React, { useState } from "react";
import { Sunrise, Sunset } from "lucide-react";
import { motion } from "framer-motion";
import { weatherStyles } from "./weatherStyles";
import LoadingRing from "../loadingRing/loadingRing.jsx";
import ErrorModal from "../ErrorModal/ErrorModal.jsx";
import Compass from "../Compass/Compass.jsx";
import { toCelsius, toMmHg, toKm } from "../../utils/formatValues";
import degToCompass from "../../utils/compassFunction.js";
import formatTime from "../../utils/time";
import internetConnectionStatus from "../../utils/internetConnectionStatus.js";
import WeatherDaysSection from "../WeatherDaysSection/WeatherDaysSection.jsx";

const API_KEY = import.meta.env.VITE_API_KEY;

const WeatherWidget = () => {
  const isOnline = internetConnectionStatus();
  const [weatherDays, setWeatherDays] = useState([]);
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [firstLoad, setFirstLoad] = useState(false);
  const [showError, setShowError] = useState(false);
  const [weatherData, setWeatherData] = useState({
    city: "",
    resCity: "",
    county: "",
    temperature: "",
    feelsLike: "",
    weatherDescription: "",
    weatherIcon: "",
    humidity: "",
    pressure: "",
    windSpeed: "",
    windDeg: "",
    windDir: "",
    clouds: "",
    visibility: "",
    sunrise: "",
    sunset: "",
    dt: "",
  });


  function handleWeather() {
    if (!isOnline) {
      setShowError(true);
      return;
    }
    setLoading(true);
    setFirstLoad(true);
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&lang=ru`
    ).then((res) => {
      const data = res.json().then((json) => {
        setWeatherData({
          resCity: json.name,
          county: json.sys.country,
          temperature: toCelsius(json.main.temp),
          feelsLike: toCelsius(json.main.feels_like),
          weatherDescription: json.weather[0].description,
          weatherIcon: json.weather[0].icon,
          humidity: json.main.humidity + " %",
          pressure: toMmHg(json.main.pressure),
          windSpeed: json.wind.speed + " м/с",
          windDeg: json.wind.deg,
          windDir: degToCompass(json.wind.deg),
          clouds: json.clouds.all + " %",
          visibility: toKm(json.visibility),
          sunrise: formatTime(json.sys.sunrise, json.timezone, false),
          sunset: formatTime(json.sys.sunset, json.timezone, false),
          dt: formatTime(json.dt, json.timezone, false),
        });
        handleWeatherDays(json.coord.lat, json.coord.lon);
      });
      if (res.status !== 200) {
        setShowError(true);
        setFirstLoad(false);
      }
      setLoading(false);
    });
  }

  function handleWeatherDays(lat, lon) {
    fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&lang=ru`
    ).then((res) => {
      const data = res.json().then((json) => {
        const itemList = json.list;
        const result = [];
        let items = [];
        let prev = json.list[0];

        itemList.map((item) => {
          if (item.dt_txt.split(" ")[0] === prev.dt_txt.split(" ")[0]) {
            items.push({
              icon: item.weather[0].icon,
              date: item.dt_txt,
              temp: toCelsius(item.main.temp),
            });
          } else {
            items.push({
              icon: item.weather[0].icon,
              date: item.dt_txt,
              temp: toCelsius(item.main.temp),
            });
            result.push(items);
            items = [];
            if (itemList.indexOf(item) + 1 <= itemList.length) {
              prev = itemList[itemList.indexOf(item) + 1];
            }
          }
        });
        setWeatherDays(result);
      });
    });
  }

  // Определяем светлый или тёмный фон для текста
  const isDarkBg = ["01n","02n","03n","04n","09n","10n","11n","13n","50n"].includes(weatherData.weatherIcon);
  const textColor = isDarkBg ? "text-white" : "text-gray-800";

  return (
    <div
      className={`w-full max-w-sm sm:max-w-md md:max-w-xl lg:max-w-2xl xl:max-w-7xl 
      rounded-2xl shadow-lg transition-all duration-300 select-none
      ${weatherStyles[weatherData.weatherIcon] || "bg-gray-200"} 
      p-4`}
    >
      {/* Поиск */}
      <div className="flex flex-col lg:flex-row justify-center items-center gap-3 lg:gap-4">
        {/* Статус соединения */}
        <div className="flex justify-center mt-2">
          <p
            className={`text-sm font-medium px-3 py-1 rounded-full border
              ${isOnline
                ? "text-green-600 border-green-500 bg-green-100/40"
                : "text-red-600 border-red-500 bg-red-100/40"
              }`}
          >
            {isOnline ? "🟢 Онлайн" : "🔴 Оффлайн"}
          </p>
        </div>
        <input
          className="w-full lg:flex-1 rounded-full py-3 px-6 text-gray-800 font-bold text-base md:text-lg select-text
          bg-white/60 backdrop-blur-md border border-white/70 
          hover:bg-white/70 transition focus:outline-none focus:ring-2 focus:ring-white/50"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          type="text"
          placeholder="Введите город..."
        />
        <button
          className="w-full lg:w-auto lg:px-8 rounded-full py-3 font-bold text-base md:text-lg
          bg-white/60 backdrop-blur-md border border-white/70 
          hover:bg-white/70 text-gray-800 hover:text-gray-900
          shadow-lg hover:shadow-xl transition-all duration-200 
          focus:outline-none focus:ring-2 focus:ring-white/50"
          onClick={handleWeather}
        >
          Показать погоду
        </button>
      </div>

      {/* Контент */}
      {!loading && firstLoad && (
        <div className="mt-6">
          <div className="flex flex-col xl:flex-row xl:mt-6 xl:bg-white/5 xl:rounded-2xl 
          xl:shadow-[0_4px_30px_rgba(0,0,0,0.1)] xl:backdrop-blur-sm xl:border xl:border-white/15 xl:p-6">
            
            {/* Левая часть */}
            <div className="xl:w-1/2 xl:mr-2">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <div className="flex justify-center items-center w-full">
                  <div className="mt-2">
                    <h2 className={`text-2xl font-bold ${textColor}`}>
                      {weatherData.resCity}, {weatherData.county}
                    </h2>
                    <p className={`text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold mt-2 ${textColor}`}>
                      {weatherData.temperature}
                    </p>
                    <p className={`mt-3 text-sm sm:text-base ${textColor}`}>
                      Ощущается как <span className="font-medium">{weatherData.feelsLike}</span>
                    </p>
                  </div>
                  <div className="flex flex-col mt-5 sm:mt-8 lg:mt-11 xl:mt-13 items-center justify-center ml-6">
                    <img
                      src={`https://openweathermap.org/img/wn/${weatherData.weatherIcon}@2x.png`}
                      alt={weatherData.weatherDescription}
                      className="w-20 h-20 xl:w-24 xl:h-24"
                    />
                    <p className={`capitalize mt-2 text-sm sm:text-base text-center ${textColor}`}>
                      {weatherData.weatherDescription}
                    </p>
                  </div>
                </div>

                {/* Информация */}
                <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-1 gap-4 mt-6 lg:mt-8">
                  <ul className="bg-white/5 rounded-2xl shadow-md backdrop-blur-sm border border-white/15 flex flex-col justify-center items-center p-4">
                    <li className="font-medium">Влажность: {weatherData.humidity}</li>
                    <li className="mt-1 font-medium">Давление: {weatherData.pressure}</li>
                  </ul>
                  <div className="bg-white/5 rounded-2xl shadow-md backdrop-blur-sm border border-white/15 flex flex-row justify-around items-center p-4">
                    <ul className="flex flex-col items-center">
                      <li className="font-medium">Скорость: {weatherData.windSpeed}</li>
                      <li className="mt-1 font-medium">Направление: {weatherData.windDir}</li>
                    </ul>
                    <Compass deg={weatherData.windDeg}/>
                  </div>
                  <ul className="bg-white/5 rounded-2xl shadow-md backdrop-blur-sm border border-white/15 flex flex-col justify-center items-center p-4">
                    <li className="font-medium">Облачность: {weatherData.clouds}</li>
                    <li className="mt-1 font-medium">Видимость: {weatherData.visibility}</li>
                  </ul>
                  <div className="bg-white/5 rounded-2xl shadow-md backdrop-blur-sm border border-white/15 flex flex-col justify-center items-center p-4">
                    <ul>
                    <li className="flex items-center font-medium">
                      <Sunrise className="w-5 h-5" />
                      Восход: {weatherData.sunrise}
                    </li>
                    <li className="mt-1 flex items-center font-medium">
                      <Sunset className="w-5 h-5" />
                      Закат: {weatherData.sunset}
                    </li>
                    
                  </ul>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Правая часть */}
            <div className="xl:w-1/2 xl:ml-2">
              <WeatherDaysSection items={weatherDays} mainIcon={weatherData.weatherIcon} />
            </div>
          </div>

          {/* Время обновления */}
          <p
            className={`flex justify-center items-center mt-3 sm:mt-4 px-4 py-2 rounded-full backdrop-blur-sm  w-fit mx-auto font-medium text-sm border
            ${
              isDarkBg
                ? "bg-white/15 text-white/90 border-white/20"
                : "bg-black/5 text-gray-800 border-black/20"
            }`}
          >
            Обновлено в {weatherData.dt}
          </p>
        </div>
      )}

      {/* Состояния */}
      {loading && (
        <LoadingRing
          size={50}
          thickness={6}
          colorClass="text-blue-500"
          label="Загрузка..."
        />
      )}
      {showError && (
        <ErrorModal
          message="Что-то пошло не так при загрузке данных!"
          onClose={() => setShowError(false)}
        />
      )}
    </div>
  );
};

export default WeatherWidget;
