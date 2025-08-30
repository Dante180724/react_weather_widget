import React from "react";
import { weatherStyles } from "../../weatherWidget/weatherStyles";
const WeatherDaysCard = ({ key, icon, date, temp }) => {
  console.log(icon);
  console.log(date);
  console.log(temp);
  return (
    <div
      key={key}
      className="min-w-[80px] bg-white/20 backdrop-blur-md rounded-2xl p-3 
                   border border-red/30 flex flex-col items-center"
    >
      <p className="text-sm font-medium mb-2">{date}</p>
      <img
        src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
        alt={icon}
        className="w-12 h-12"
      />
      <p className="text-lg font-bold mt-2">{temp}°C</p>
    </div>
  );
};

export default WeatherDaysCard;
