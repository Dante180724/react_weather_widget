import React from "react";
import WeatherDaysCard from "./WeatherDaysCard/WeatherDaysCard.jsx";
import { weatherStyles } from "../weatherWidget/weatherStyles.js";

const WeatherDaysSection = ({ items }) => {
  return (
    <div className="mt-6 w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl bg-white/5 rounded-2xl shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-sm border border-white/15">
      <h3 className="text-xl font-bold text-center">Прогноз на 5 дней</h3>
      <div className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl p-4 sm:p-6 rounded-2xl gap-2 overflow-x-auto overflow-y-hidden hide-scrollbar flex flex-row">
        {items.map((item, index) => {
          return (
            <WeatherDaysCard
              key={index}
              icon={item.icon}
              date={item.date}
              temp={item.temp}
            />
          );
        })}
      </div>
    </div>
  );
};

export default WeatherDaysSection;
