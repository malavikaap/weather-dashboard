import React, { useState } from "react";
import { getWeatherData } from "./api/weatherAPI";
import SearchBar from "./assets/components/SearchBar";
import WeatherCard from "./assets/components/WeatherCard";
import { WiDayCloudy } from "react-icons/wi";

function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = async (city) => {
    try {
      const data = await getWeatherData(city);
      setWeather(data);
      setError("");
    } catch {
      setError("City not found. Please try again.");
      setWeather(null);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-blue-500 dark:bg-gray-900 transition-all duration-300 px-4 sm:px-6 md:px-8">
      <div
        className="w-full max-w-md sm:max-w-lg md:max-w-xl 
        bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 
        dark:from-gray-700 dark:via-gray-800 dark:to-gray-900 
        rounded-3xl shadow-2xl p-6 sm:p-8 text-center flex flex-col justify-between 
        border border-white/50 backdrop-blur-lg 
        animate-fade-in hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(147,197,253,0.6)] 
        transition-all duration-500 ease-out"
      >
        {/* Header with icon */}
        <div>
          <div className="flex justify-center items-center gap-2 sm:gap-3 mb-10 mt-10 sm:mt-16">
            <WiDayCloudy className="text-4xl sm:text-5xl text-blue-500 animate-bounce" />
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-700 dark:text-white animate-slide-down">
              Real-Time Weather Dashboard
            </h1>
          </div>

          {/* Search Bar */}
          <SearchBar onSearch={handleSearch} />

          {error && (
            <p className="text-red-500 font-medium mt-4 animate-pulse text-sm sm:text-base">
              {error}
            </p>
          )}
        </div>

        {/* Weather Card Section */}
        <div className="flex-grow flex items-center justify-center mt-8 sm:mt-12">
          {weather && (
            <div className="animate-fade-up w-full flex justify-center">
              <WeatherCard data={weather} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
