import React from "react";

const Compass = ({ deg = 0 }) => {
  return (
    <div className="relative w-32 h-32 rounded-full border-4 border-white/30 flex items-center justify-center bg-white/10 shadow-inner">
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

      {/* Стрелка */}
      <div
        className="absolute w-1 h-12 bg-red-500 rounded-full origin-bottom transition-transform duration-700 ease-out"
        style={{ transform: `rotate(${deg}deg)` }}
      ></div>

      {/* Центральная точка */}
      <div className="w-3 h-3 rounded-full bg-black absolute"></div>
    </div>
  );
};

export default Compass;
