import React from "react";
import WeatherDaysCard from "./WeatherDaysCard/WeatherDaysCard.jsx";

const WeatherDaysSection = ({ items }) => {
  return (
    <div className="border">
      {items.map((item) => {
        <WeatherDaysCard icon={item.icon} date={item.date} temp={item.temp} />;
      })}
    </div>
  );
};

export default WeatherDaysSection;
