import React from "react";
import { WiHumidity, WiStrongWind } from "react-icons/wi";

const WeatherCard = ({ data }) => {
  if (!data) return null;

  const { name, main, weather, wind } = data;

  return (
    <div className="bg-white/60 dark:bg-gray-800/70 shadow-lg rounded-2xl p-6 text-center w-full max-w-xs sm:max-w-sm backdrop-blur-md transition-all duration-500 hover:scale-[1.03] hover:shadow-xl">
      <h2 className="text-xl sm:text-2xl font-bold mb-2 text-gray-800 dark:text-white">
        {name}
      </h2>
      <p className="text-gray-600 dark:text-gray-300 capitalize text-sm sm:text-base">
        {weather[0].description}
      </p>
      <h1 className="text-4xl sm:text-5xl font-bold mt-4 text-blue-600 dark:text-blue-400">
        {Math.round(main.temp)}°C
      </h1>

      <div className="mt-6 flex justify-around text-gray-700 dark:text-gray-300">
        <div className="flex items-center gap-1">
          <WiHumidity className="text-2xl text-blue-500" />
          <p className="text-sm sm:text-base">{main.humidity}%</p>
        </div>
        <div className="flex items-center gap-1">
          <WiStrongWind className="text-2xl text-green-500" />
          <p className="text-sm sm:text-base">{wind.speed} m/s</p>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
