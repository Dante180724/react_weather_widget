import React from "react";

const WeatherDaysCard = (icon, date, temp) => {
  return (
    <div
      className={`w-50 h-50 rounded-2xl ${
        weatherStyles[weatherData.weatherIcon]
      } || bg-gray-200`}
    >
      <p>Дата: {date}</p>
      <p>{temp}</p>
    </div>
  );
};

export default WeatherDaysCard;
