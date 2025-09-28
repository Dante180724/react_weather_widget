// import React from "react";
// import { weatherStyles } from "../../weatherWidget/weatherStyles";
// import { getHour } from "../../../utils/formatValues";

// const WeatherDaysCard = ({ icon, date, temp }) => {
//   const backgroundStyle =
//     weatherStyles[icon] ||
//     "bg-gradient-to-b from-blue-200 via-blue-300 to-blue-400 text-gray-800";

//   return (
//     <div
//       data-testid="weather-days-card"
//       className={`w-[100px] h-[130px] ${backgroundStyle} backdrop-blur-md rounded-2xl p-4 
//                     shadow-lg hover:shadow-xl
//                    flex flex-col items-center justify-center
//                    transform hover:scale-105 transition-all duration-300
//                    cursor-pointer group`}
//     >
//       <p className="text-md font-semibold mb-3 opacity-90 group-hover:opacity-100 transition-opacity">
//         {`${getHour(date)}:00`}
//       </p>
//       <div className="relative mb-3">
//         <img
//           src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
//           alt={icon}
//           className="w-13 h-13 drop-shadow-lg group-hover:scale-110 transition-transform duration-300"
//         />
//       </div>
//       <p className="text-xl font-bold tracking-tight group-hover:scale-105 transition-transform duration-300">
//         {temp}
//       </p>
//     </div>
//   );
// };

// export default WeatherDaysCard;


import React from "react";
import { getHour } from "../../../utils/formatValues";
import { weatherStyles } from "../../weatherWidget/weatherStyles";

const WeatherDaysCard = ({ icon, date, temp }) => {
   const backgroundStyle =
     weatherStyles[icon] ||
     "bg-gradient-to-b from-blue-200 via-blue-300 to-blue-400 text-gray-800";
  return (
    <div
      data-testid="weather-days-card"
      className={`w-[90px] h-[120px] ${backgroundStyle} rounded-xl p-3
                 bg-white/10 backdrop-blur-md
                 shadow-sm hover:shadow-lg hover:shadow-white/10 hover:scale-105
                 flex flex-col items-center justify-between
                 transition-all duration-300`}
    >
      <p className="text-sm font-semibold opacity-70">
        {`${getHour(date)}:00`}
      </p>

      <div className="flex-1 flex items-center justify-center">
        <img
          src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
          alt={icon}
          className="w-12 h-12 filter drop-shadow-sm"
        />
      </div>

      <p className="text-base font-semibold opacity-90">{temp}°</p>
    </div>
  );
};

export default WeatherDaysCard;
