import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import WeatherDaysCard from "./WeatherDaysCard/WeatherDaysCard.jsx";

const WeatherDaysSection = ({ items }) => {
  const scrollContainerRef = useRef(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -200,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 200,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="mt-6 gap-4 w-full bg-white/5 rounded-2xl shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-sm border border-white/15">
      <h3 className="text-xl font-bold text-center pt-6 pb-4">
        Прогноз на 5 дней
      </h3>
      <div className="relative p-4 sm:p-6">
        <button
          onClick={scrollLeft}
          className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 rounded-full p-2 backdrop-blur-sm border border-white/20 transition-all duration-200"
          aria-label="Scroll left"
        >
          <ChevronLeft size={20} className="text-white" />
        </button>

        <div
          ref={scrollContainerRef}
          className="overflow-x-auto overflow-y-hidden hide-scrollbar grid grid-col-5 gap-2 w-[calc(100%-40px)]"
        >
          {items.map((row, rowIndex) => (
            <div key={rowIndex} className="gap-2 min-w-fit">
              <p className="w-[11%] whitespace-nowrap font-semibold m-1">
                {row[0]?.date
                  ? new Date(row[0].date).toLocaleDateString("ru-RU", {
                      weekday: "long",
                    })
                  : "День"}{" "}
              </p>
              <div className="flex flex-row gap-1.5">
              {row.map((item, index) => (
                <WeatherDaysCard
                  key={index}
                  icon={item.icon}
                  date={item.date}
                  temp={item.temp}
                />
              ))}
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={scrollRight}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 bg-white/20 hover:bg-white/30 rounded-full p-2 backdrop-blur-sm border border-white/20 transition-all duration-200"
          aria-label="Scroll right"
        >
          <ChevronRight size={20} className="text-white" />
        </button>
      </div>
    </div>
  );
};

export default WeatherDaysSection;
