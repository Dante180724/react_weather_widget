import React from "react";
import WeatherDaysCard from "./WeatherDaysCard/WeatherDaysCard.jsx";

const WeatherDaysSection = ({ items }) => {
  return (
    <div className="border mt-[100px] w-full h-[100px] flex flex-row justify-between">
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
  );
};

export default WeatherDaysSection;
