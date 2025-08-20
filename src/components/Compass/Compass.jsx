import React from "react";

const Compass = ({ deg = 0 }) => {
  // деления каждые 45°
  const ticks = Array.from({ length: 8 }, (_, i) => i * 45);

  return (
    <div className="relative w-40 h-40 rounded-full border-2 border-white/40 flex items-center justify-center bg-white/10 shadow-inner">
      {/* Подписи сторон света */}
      <span className="absolute top-1/2 left-2 -translate-y-1/2 text-xs font-bold">
        З
      </span>
      <span className="absolute top-1/2 right-2 -translate-y-1/2 text-xs font-bold">
        В
      </span>
      <span className="absolute top-2 left-1/2 -translate-x-1/2 text-xs font-bold">
        С
      </span>
      <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs font-bold">
        Ю
      </span>

      {/* Маленькие деления по окружности */}
      {ticks.map((angle, i) => (
        <div
          key={i}
          className="absolute w-[2px] h-3 bg-white/70"
          style={{
            transform: `rotate(${angle}deg) translateY(-80px)`,
            transformOrigin: "center center",
          }}
        ></div>
      ))}

      {/* Стрелка */}
      <div
        className="absolute flex flex-col items-center w-2 h-24 transition-transform duration-700 ease-out"
        style={{
          transform: `rotate(${deg}deg)`,
          transformOrigin: "center center",
        }}
      >
        {/* Наконечник */}
        <div
          className="w-0 h-0"
          style={{
            borderLeft: "6px solid transparent",
            borderRight: "6px solid transparent",
            borderBottom: "12px solid #ef4444", // красный
          }}
        ></div>

        {/* Красная часть */}
        <div className="flex-1 bg-red-500 w-2"></div>
        {/* Серая часть */}
        <div className="flex-1 bg-gray-400 w-2"></div>
      </div>

      {/* Центральная точка */}
      <div className="w-3 h-3 rounded-full bg-black absolute"></div>
    </div>
  );
};

export default Compass;
