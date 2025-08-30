import React from "react";
import { weatherStyles } from "../../weatherWidget/weatherStyles";
const WeatherDaysCard = ({ key, icon, date, temp }) => {
  console.log(icon);
  console.log(date);
  console.log(temp);
  return (
    <div
      key={key}
      className={`w-30 h-40 rounded-2xl  ${weatherStyles[icon]} || bg-gray-200`}
    >
      <img
        src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
        alt={icon}
        className="w-20 h-20 mt-5 ml-4"
      />
      <p>Дата: {date}</p>
      <p>{temp}</p>
    </div>
  );
};

export default WeatherDaysCard;
