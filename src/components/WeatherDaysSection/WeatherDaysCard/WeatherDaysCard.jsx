import React from "react";
import { weatherStyles } from "../../weatherWidget/weatherStyles";
import { getHour } from "../../../utils/formatValues";

const WeatherDaysCard = ({ icon, date, temp }) => {
  const backgroundStyle =
    weatherStyles[icon] ||
    "bg-gradient-to-b from-blue-200 via-blue-300 to-blue-400 text-gray-800";

  return (
    <div
      data-testid="weather-days-card"
      className={`min-w-[180px] ${backgroundStyle} backdrop-blur-md rounded-2xl p-4 
                   border border-white/30 shadow-lg hover:shadow-xl
                   flex flex-col items-center justify-center
                   transform hover:scale-105 transition-all duration-300
                   cursor-pointer group`}
    >
      <p className="text-sm font-semibold mb-3 opacity-90 group-hover:opacity-100 transition-opacity">
        {`${getHour(date)}:00`}
      </p>
      <div className="relative mb-3">
        <img
          src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
          alt={icon}
          className="w-16 h-16 drop-shadow-lg group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <p className="text-xl font-bold tracking-tight group-hover:scale-105 transition-transform duration-300">
        {temp}
      </p>
    </div>
  );
};

export default WeatherDaysCard;
