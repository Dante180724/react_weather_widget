
import React from "react";
import { useState } from "react";
import { Sunrise, Sunset } from "lucide-react";
import { motion } from "framer-motion";
import { weatherStyles } from "./weatherStyles";
import { API_KEY } from "../../constans/API_KEY";
import LoadingRing from "../LoadingRing/LoadingRing.jsx";
import ErrorModal from "../ErrorModal/ErrorModal.jsx";
import Compass from "../Compass/Compass.jsx";
import { toCelsius, toMmHg, toKm, getHour } from "../../utils/formatValues";
import degToCompass from "../../utils/compassFunction.js";
import formatTime from "../../utils/time";
import WeatherDaysSection from "../WeatherDaysSection/WeatherDaysSection.jsx";

const WeatherWidget = () => {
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
          sunrise: formatTime(json.sys.sunrise, json.timezone, false), // "чч:мм"
          sunset: formatTime(json.sys.sunset, json.timezone, false),
          dt: formatTime(json.dt, json.timezone, false), // "чч:мм:сс"
        });
        handleWeatherDays(json.coord.lat, json.coord.lon);
      });
      if (res.status !== 200) {
        setShowError(true);
        setFirstLoad(false);
      }

      console.log(data);
      setLoading(false);
    });
  }
  function handleWeatherDays(lat, lon) {
    fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&lang=ru`
    ).then((res) => {
      const data = res.json().then((json) => {
        const itemList = json.list;
        console.log(itemList);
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
        console.log("mapped items", result);
        setWeatherDays(result);
      });
    });
  }

  return (
    <div
      className={`w-full max-w-sm sm:max-w-md md:max-w-xl lg:max-w-2xl xl:max-w-7xl rounded-2xl shadow-lg transition-all duration-300 ${
        weatherStyles[weatherData.weatherIcon] || "bg-gray-200"
      } p-4 sm:p-6 md:p-6 lg:p-6`}
    >
      <div className="flex flex-col lg:flex-row justify-center items-center gap-2 lg:gap-4">
        <input
          className="w-full lg:flex-1 rounded-full py-3 px-6 text-gray-800 font-extrabold text-base md:text-lg
bg-white/60 backdrop-blur-md border border-white/70 
hover:bg-white/70 transition mt-2 focus:outline-none focus:ring-2 focus:ring-white/50"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          type="text"
          placeholder="Введите город..."
        />
        <button
          className="w-full lg:w-auto lg:px-8 rounded-full py-3 font-bold text-base md:text-lg
  bg-white/60 backdrop-blur-md border border-white/70 
  hover:bg-white/70 transition mt-2
  text-gray-800 hover:text-gray-900
  shadow-lg hover:shadow-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white/50"
          onClick={handleWeather}
        >
          Показать погоду
        </button>
      </div>
      {!loading && firstLoad && (
        <div>
          <div className="flex flex-col xl:flex-row xl:mt-6 xl:bg-white/5 xl:rounded-2xl xl:shadow-[0_4px_30px_rgba(0,0,0,0.1)] xl:backdrop-blur-sm xl:border xl:border-white/15 xl:p-4">
            <div className="xl:w-1/2 xl:mr-2">
            <motion.div
        initial={{ opacity: 0, y:30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
              <div className="flex justify-center items-center w-full">
                <div className="mt-3">
                  <h2 className="text-2xl font-bold">
                    {weatherData.resCity}, {weatherData.county}
                  </h2>

                  <p className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-semibold">
                    {weatherData.temperature}
                  </p>
                  <div className="flex flex-col sm:flex-row">
                    <p className="mt-2 text-gray-960">Ощущается как: </p>
                    <p className="sm:ml-2 sm:mt-2">{weatherData.feelsLike} </p>
                  </div>
                </div>
                <div className="flex flex-col items-center justify-center sm: md:ml-5 lg:ml-5">
                  <img
                    src={`https://openweathermap.org/img/wn/${weatherData.weatherIcon}@2x.png`}
                    alt={weatherData.weatherDescription}
                    className="w-20 h-20 mt-[20px] ml-4 sm:mt-[35px] md:mt-[40px] lg:mt-[55px] xl:w-25 xl:h-25 xl:mt-[60px]"
                  />
                  <p className="capitalize ml-4 sm:mb-3 md:mb-2 lg:mb-2">
                    {weatherData.weatherDescription}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-1 gap-4 mt-6 lg:mt-8">
                <div className="bg-white/5 rounded-2xl shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-sm border border-white/15 flex justify-center items-center flex-col p-4 lg:p-6">
                  <p className="mb-1 font-medium">
                    Влажность: {weatherData.humidity}
                  </p>
                  <p className="mt-1 font-medium">
                    Давление: {weatherData.pressure}
                  </p>
                </div>
                <div className="bg-white/5 rounded-2xl shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-sm border border-white/15 flex flex-row justify-around overflow-hidden p-4 lg:p-6">
                  <div className="flex justify-center items-start flex-col w-1/2 overflow-hidden">
                    <p className="mb-1 font-medium  whitespace-nowrap sm: text-xs ">
                      Скорость ветра:
                    </p>
                    <p className="ml-4 text-lg">{weatherData.windSpeed}</p>
                    <p className="mt-1 text-xl whitespace-nowrap sm:text-xs  ">
                      Направление ветра:
                    </p>
                    <p className="ml-8 text-lg">{weatherData.windDir}</p>
                  </div>
                  <div className="ml-1 flex justify-center items-center  ">
                    <Compass deg={weatherData.windDeg} />
                  </div>
                </div>
                <div className="bg-white/5 rounded-2xl shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-sm border border-white/15 flex justify-center items-center flex-col p-4 lg:p-6">
                  <p className="mb-1 font-medium">
                    Облачность: {weatherData.clouds}
                  </p>
                  <p className="mt-1 font-medium">
                    Видимость: {weatherData.visibility}
                  </p>
                </div>
                <div className="bg-white/5 rounded-2xl shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-sm border border-white/15 flex items-center flex-col p-4 lg:p-6">
                  <p className="mb-1 ml-1 font-medium flex items-center">
                    <Sunrise className="w-5 h-5 mr-2 dark:text-white/70" />
                    Восход: {weatherData.sunrise}
                  </p>
                  <p className="mt-1 mr-2 font-medium flex items-center">
                    <Sunset className="w-5 h-5 mr-2 dark:text-white/70" />
                    Закат: {weatherData.sunset}
                  </p>
                </div>
              </div>
              </motion.div>
            </div>
            <div className="xl:w-1/2 xl:ml-2">
              <WeatherDaysSection items={weatherDays} />
            </div>
          </div>
          <p
            className={`mt-4 px-4 py-2 rounded-full backdrop-blur-sm inline-block font-medium text-sm border
  ${
    ["01n", "02n", "03n", "04n", "09n", "10n", "11n", "13n", "50n"].includes(
      weatherData.weatherIcon
    )
      ? "bg-white/15 text-white/90 border-white/20" // Для ночных фонов
      : "bg-black/5 text-gray-800 border-black/20" // Для дневных фонов
  }`}
          >
            Обновлено в {weatherData.dt}
          </p>
        </div>
      )}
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
