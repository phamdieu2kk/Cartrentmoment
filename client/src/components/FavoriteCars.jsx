// src/components/FavoriteCars.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';

const currency = import.meta.env.VITE_CURRENCY;
const FAVORITES_KEY = "favoriteCars";

const FavoriteCars = () => {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState([]);

  // Load favorite cars từ localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
    setFavorites(saved);
  }, []);

  const removeFavorite = (carId) => {
    const updated = favorites.filter(car => car._id !== carId);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    setFavorites(updated);
  };

  if (favorites.length === 0) {
    return (
      <div className="py-20 text-center text-gray-500">
        You have no favorite cars yet.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2 lg:grid-cols-3">
      {favorites.map((car) => (
        <div
          key={car._id}
          onClick={() => navigate(`/car-details/${car._id}`)}
          className="relative overflow-hidden transition-transform duration-500 bg-white shadow-lg cursor-pointer group rounded-2xl hover:-translate-y-2 hover:shadow-2xl"
        >
          {/* Image */}
          <div className="relative overflow-hidden h-52 md:h-56 rounded-t-2xl">
            <img
              src={car.image}
              alt={`${car.brand} ${car.model}`}
              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
            />
            {car.isAvaliable && (
              <span className="absolute px-3 py-1 text-xs text-white bg-green-500 rounded-full shadow top-4 left-4">
                Available Now
              </span>
            )}

            {/* Remove Favorite */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                removeFavorite(car._id);
              }}
              className="absolute flex items-center justify-center w-8 h-8 transition-colors rounded-full shadow top-4 right-4 bg-white/80 hover:bg-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="w-5 h-5 text-red-500"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Details */}
          <div className="p-4 md:p-5">
            <h3 className="text-lg font-semibold text-gray-800 md:text-xl">
              {car.brand} {car.model}
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              {car.category} • {car.year}
            </p>

            <div className="grid grid-cols-2 mt-4 text-gray-600 gap-y-2">
              <div className="flex items-center text-sm">
                <img src={assets.users_icon} alt="Seats" className="w-4 h-4 mr-2" />
                <span>{car.seating_capacity} Seats</span>
              </div>
              <div className="flex items-center text-sm">
                <img src={assets.fuel_icon} alt="Fuel" className="w-4 h-4 mr-2" />
                <span>{car.fuel_type}</span>
              </div>
              <div className="flex items-center text-sm">
                <img src={assets.car_icon} alt="Transmission" className="w-4 h-4 mr-2" />
                <span>{car.transmission}</span>
              </div>
              <div className="flex items-center text-sm">
                <img src={assets.location_icon} alt="Location" className="w-4 h-4 mr-2" />
                <span>{car.location}</span>
              </div>
            </div>

            <div className="flex items-center justify-between mt-5">
              <div className="text-lg font-bold text-gray-800 md:text-xl">
                {currency}{car.pricePerDay}
                <span className="text-sm text-gray-500"> /day</span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/car-details/${car._id}`);
                }}
                className="px-4 py-2 text-sm font-medium text-white transition bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                View
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FavoriteCars;
