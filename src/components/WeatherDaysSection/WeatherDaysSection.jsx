// import React, { useRef } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import { motion } from "framer-motion";
// import WeatherDaysCard from "./WeatherDaysCard/WeatherDaysCard.jsx";

// const WeatherDaysSection = ({ items }) => {
//   const scrollContainerRef = useRef(null);

//   const scrollLeft = () => {
//     if (scrollContainerRef.current) {
//       scrollContainerRef.current.scrollBy({
//         left: -300,
//         behavior: "smooth",
//       });
//     }
//   };

//   const scrollRight = () => {
//     if (scrollContainerRef.current) {
//       scrollContainerRef.current.scrollBy({
//         left: 300,
//         behavior: "smooth",
//       });
//     }
//   };

//   return (
//     <div className="mt-8 xl:mt-3 w-full bg-white/5 rounded-3xl shadow-xl backdrop-blur-md border border-white/10 overflow-hidden">
//       {/* Заголовок */}
//       <h3 className="text-2xl font-bold text-center py-6 tracking-tight text-black">
//         Прогноз на 5 дней
//       </h3>

//       <div className="relative px-6 pb-6">
//         {/* Кнопка влево */}
//         <button
//           onClick={scrollLeft}
//           className="absolute left-2 top-1/2 -translate-y-1/2 z-10 
//                      bg-gradient-to-b from-white/20 to-white/10 
//                      hover:from-white/30 hover:to-white/20
//                      rounded-full p-3 backdrop-blur-sm border border-white/10 
//                      shadow-md transition-all duration-300"
//           aria-label="Scroll left"
//         >
//           <ChevronLeft size={22} className="text-white" />
//         </button>

//         {/* Список дней */}
//         <div
//           ref={scrollContainerRef}
//           className="overflow-x-auto hide-scrollbar flex flex-col gap-6 scroll-smooth"
//         >
//           {items.map((row, rowIndex) => (
//             <motion.div
//               key={rowIndex}
//               className="flex flex-col items-left gap-3 min-w-fit"
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, amount: 0.2 }}
//               transition={{ duration: 0.5, delay: rowIndex * 0.15 }}
//             >
//               <p className="w-[10%] text-base font-semibold text-black capitalize">
//                 {row[0]?.date
//                   ? new Date(row[0].date).toLocaleDateString("ru-RU", {
//                       weekday: "long",
//                     })
//                   : "День"}
//               </p>
//               <div className="flex flex-row gap-3">
//                 {row.map((item, index) => (
//                   <motion.div
//                     key={index}
//                     initial={{ opacity: 0, scale: 0.9 }}
//                     whileInView={{ opacity: 1, scale: 1 }}
//                     viewport={{ once: true, amount: 0.2 }}
//                     transition={{ duration: 0.4, delay: index * 0.1 }}
//                   >
//                     <WeatherDaysCard
//                       icon={item.icon}
//                       date={item.date}
//                       temp={item.temp}
//                     />
//                   </motion.div>
//                 ))}
//               </div>
//             </motion.div>
//           ))}
//         </div>

//         {/* Кнопка вправо */}
//         <button
//           onClick={scrollRight}
//           className="absolute right-2 top-1/2 -translate-y-1/2 z-10 
//                      bg-gradient-to-b from-white/20 to-white/10 
//                      hover:from-white/30 hover:to-white/20
//                      rounded-full p-3 backdrop-blur-sm border border-white/10 
//                      shadow-md transition-all duration-300"
//           aria-label="Scroll right"
//         >
//           <ChevronRight size={22} className="text-white" />
//         </button>
//       </div>
//     </div>
//   );
// };

// export default WeatherDaysSection;


import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import WeatherDaysCard from "./WeatherDaysCard/WeatherDaysCard.jsx";

const WeatherDaysSection = ({ items }) => {
  const scrollContainerRef = useRef(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -280, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 280, behavior: "smooth" });
    }
  };

  return (
    <div className="mt-6 w-full bg-white/10 rounded-2xl shadow-lg backdrop-blur-lg border border-white/5 overflow-hidden">
      {/* Заголовок */}
      <h3 className="text-lg font-semibold text-center py-4 tracking-wide text-white/90">
        Прогноз на 5 дней
      </h3>

      <div className="relative px-6 pb-6">
        {/* Кнопка влево (стеклянная) */}
        <button
          onClick={scrollLeft}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 
                     bg-gradient-to-b from-white/20 to-white/10 
                     hover:from-white/30 hover:to-white/20
                     rounded-full p-3 backdrop-blur-sm border border-white/10 
                     shadow-md transition-all duration-300"
          aria-label="Scroll left"
        >
          <ChevronLeft size={22} className="text-white" />
        </button>

        {/* Список дней */}
        <div
          ref={scrollContainerRef}
          className="overflow-x-auto hide-scrollbar flex flex-col gap-6 scroll-smooth"
        >
          {items.map((row, rowIndex) => {
            const weekday = row[0]?.date
              ? new Date(row[0].date).toLocaleDateString("ru-RU", {
                  weekday: "long",
                })
              : "День";

            return (
              <motion.div
                key={rowIndex}
                className="flex flex-col gap-2 min-w-fit"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: rowIndex * 0.1 }}
              >
                <p className="text-xs font-medium text-white/70 uppercase tracking-wide mb-1">
                  {weekday}
                </p>
                <div className="flex flex-row gap-3">
                  {row.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                    >
                      <WeatherDaysCard
                        icon={item.icon}
                        date={item.date}
                        temp={item.temp}
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Кнопка вправо (стеклянная) */}
        <button
          onClick={scrollRight}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 
                     bg-gradient-to-b from-white/20 to-white/10 
                     hover:from-white/30 hover:to-white/20
                     rounded-full p-3 backdrop-blur-sm border border-white/10 
                     shadow-md transition-all duration-300"
          aria-label="Scroll right"
        >
          <ChevronRight size={22} className="text-white" />
        </button>
      </div>
    </div>
  );
};

export default WeatherDaysSection;
