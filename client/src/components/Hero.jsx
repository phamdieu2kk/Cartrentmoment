import React, { useState } from "react";
import { motion } from "framer-motion";
import { assets, cityList } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

const Hero = () => {
  const { pickupDate, setPickupDate, navigate } = useAppContext();

  const [pickupLocation, setPickupLocation] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [dropLocation, setDropLocation] = useState("");
  const [dropDate, setDropDate] = useState("");
  const [dropTime, setDropTime] = useState("");
  const [activeCard, setActiveCard] = useState("pickup"); // 'pickup' hoặc 'dropoff'

  const handleSwap = () => {
    const temp = { pickupLocation, pickupDate, pickupTime };
    setPickupLocation(dropLocation);
    setPickupDate(dropDate);
    setPickupTime(dropTime);
    setDropLocation(temp.pickupLocation);
    setDropDate(temp.pickupDate);
    setDropTime(temp.pickupTime);

    // Đổi trạng thái active của chấm tròn
    setActiveCard(activeCard === "pickup" ? "dropoff" : "pickup");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(
      `/cars?pickupLocation=${pickupLocation}&pickupDate=${pickupDate}&returnDate=${dropDate}`
    );
  };

  // motion variants reusable
  const fadeInUp = {
    initial: { opacity: 0, y: 50, scale: 0.95 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.6 },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center justify-center min-h-screen px-4 text-center bg-gray-50"
    >
      {/* Title */}
      <motion.h1
        {...fadeInUp}
        transition={{ ...fadeInUp.transition, delay: 0.2 }}
        className="text-4xl font-semibold md:text-5xl"
      >
        Luxury Cars on Rent
      </motion.h1>

      {/* Search button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="flex justify-end w-full max-w-6xl mt-4 sm:mt-6"
      >
        <motion.button
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.4 }}
          type="submit"
          onClick={handleSearch}
          className="flex items-center justify-center gap-2 px-6 py-3 text-white rounded-full bg-primary hover:bg-primary-dull"
        >
          <img
            src={assets.search_icon}
            alt="search"
            className="w-5 h-5 brightness-300"
          />
          Search
        </motion.button>
      </motion.div>

      {/* Form PickUp & DropOff */}
      <motion.form
        onSubmit={handleSearch}
        {...fadeInUp}
        transition={{ ...fadeInUp.transition, delay: 0.4 }}
        className="flex flex-col w-full max-w-6xl gap-4 p-4 mt-4 bg-white shadow-lg rounded-xl sm:flex-row sm:items-center sm:gap-3"
      >
        {/* Pick-Up */}
        <div className="flex-1 w-full p-8 bg-white rounded-xl shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
          <div className="flex items-center gap-2 mb-6 text-xl font-bold text-gray-900">
            <div
              className={`w-4 h-4 rounded-full ${
                activeCard === "pickup" ? "bg-purple-600" : "border border-gray-400"
              }`}
            ></div>
            <span
              className="cursor-pointer"
              onClick={() => setActiveCard("pickup")}
            >
              Pick-Up
            </span>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="flex flex-col items-start gap-1">
              <label className="text-sm font-medium text-gray-500">Locations</label>
              <select
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                className="w-full text-sm text-gray-700 bg-transparent border-b border-gray-300 outline-none appearance-none"
                required
              >
                <option value="">Select city</option>
                {cityList.map((city, idx) => (
                  <option key={idx} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col items-start gap-1">
              <label className="text-sm font-medium text-gray-500">Date</label>
              <input
                type="date"
                value={pickupDate || ""}
                onChange={(e) => setPickupDate(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                className="w-full text-sm text-gray-700 bg-transparent border-b border-gray-300 outline-none appearance-none"
                required
              />
            </div>
            <div className="flex flex-col items-start gap-1">
              <label className="text-sm font-medium text-gray-500">Time</label>
              <input
                type="time"
                value={pickupTime || ""}
                onChange={(e) => setPickupTime(e.target.value)}
                className="w-full text-sm text-gray-700 bg-transparent border-b border-gray-300 outline-none appearance-none"
                required
              />
            </div>
          </div>
        </div>

        {/* Swap */}
        <div className="flex items-center justify-center">
          <button
            type="button"
            onClick={handleSwap}
            className="p-2 text-white bg-blue-600 rounded shadow-md hover:bg-blue-700"
          >
            ⇅
          </button>
        </div>

        {/* Drop-Off */}
        <div className="flex-1 w-full p-8 bg-white rounded-xl shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
          <div className="flex items-center gap-2 mb-6 text-xl font-bold text-gray-900">
            <div
              className={`w-4 h-4 rounded-full ${
                activeCard === "dropoff" ? "bg-purple-600" : "border border-gray-400"
              }`}
            ></div>
            <span
              className="cursor-pointer"
              onClick={() => setActiveCard("dropoff")}
            >
              Drop-Off
            </span>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="flex flex-col items-start gap-1">
              <label className="text-sm font-medium text-gray-500">Locations</label>
              <select
                value={dropLocation}
                onChange={(e) => setDropLocation(e.target.value)}
                className="w-full text-sm text-gray-700 bg-transparent border-b border-gray-300 outline-none appearance-none"
                required
              >
                <option value="">Select city</option>
                {cityList.map((city, idx) => (
                  <option key={idx} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col items-start gap-1">
              <label className="text-sm font-medium text-gray-500">Date</label>
              <input
                type="date"
                value={dropDate || ""}
                onChange={(e) => setDropDate(e.target.value)}
                min={pickupDate || new Date().toISOString().split("T")[0]}
                className="w-full text-sm text-gray-700 bg-transparent border-b border-gray-300 outline-none appearance-none"
                required
              />
            </div>
            <div className="flex flex-col items-start gap-1">
              <label className="text-sm font-medium text-gray-500">Time</label>
              <input
                type="time"
                value={dropTime || ""}
                onChange={(e) => setDropTime(e.target.value)}
                className="w-full px-3 py-2 mt-1 text-sm text-gray-700 bg-transparent border-b border-gray-300 outline-none appearance-none"
                required
              />
            </div>
          </div>
        </div>
      </motion.form>

      {/* Main Car Image */}
      <motion.img
        {...fadeInUp}
        transition={{ ...fadeInUp.transition, delay: 0.6 }}
        src={assets.main_car}
        alt="car"
        className="max-h-72 md:max-h-[22rem] mt-6"
      />
    </motion.div>
  );
};

export default Hero;