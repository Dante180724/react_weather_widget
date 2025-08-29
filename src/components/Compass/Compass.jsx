import React from "react";

const Compass = ({ deg = 0 }) => {
  // деления каждые 45°
  const ticks = Array.from({ length: 8 }, (_, i) => i * 45);

  return (
    <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-white/40 flex items-center justify-center bg-white/10 shadow-inner">
      {/* Подписи сторон света */}
      <span className="absolute top-1/2 left-1 -translate-y-1/2 text-[10px] font-bold">
        З
      </span>
      <span className="absolute top-1/2 right-1 -translate-y-1/2 text-[10px] font-bold">
        В
      </span>
      <span className="absolute top-1 left-1/2 -translate-x-1/2 text-[10px] font-bold">
        С
      </span>
      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[10px] font-bold">
        Ю
      </span>

      {/* Маленькие деления по окружности */}
      {ticks.map((angle, i) => (
        <div
          key={i}
          className="absolute w-[1px] h-2 bg-white/70"
          style={{
            transform: `rotate(${angle}deg) translateY(-40px)`,
            transformOrigin: "center center",
          }}
        ></div>
      ))}

      {/* Стрелка */}
      <div
        className="absolute flex flex-col items-center w-0 h-9 transition-transform duration-700 ease-out"
        style={{
          transform: `rotate(${deg}deg)`,
          transformOrigin: "center center",
        }}
      >
        {/* Наконечник */}
        <div
          className="w-0 h-0"
          style={{
            borderLeft: "2px solid transparent",
            borderRight: "3px solid transparent",
            borderBottom: "6px solid #ef4444", // красный
          }}
        ></div>

        {/* Красная часть */}
        <div className="flex-1 bg-red-500 w-1"></div>
        {/* Серая часть */}
        <div className="flex-1 bg-white w-1"></div>
      </div>

      {/* Центральная точка */}
      <div className="w-2 h-2 rounded-full bg-black absolute"></div>
    </div>
  );
};

export default Compass;
