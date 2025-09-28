import React, { useState, useEffect } from 'react';
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';

const currency = import.meta.env.VITE_CURRENCY;
const FAVORITES_KEY = "favoriteCars";

const CarCard = ({ car }) => {
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);

  // Load trạng thái favorite từ localStorage
  useEffect(() => {
  const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
  setIsFavorite(saved.some(item => item._id === car._id));
}, [car._id]);

const toggleFavorite = (e) => {
  e.stopPropagation(); // ngăn navigate khi click
  const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
  let updated;
  
  if (isFavorite) {
    // Xoá xe khỏi danh sách yêu thích
    updated = saved.filter(item => item._id !== car._id);
  } else {
    // Thêm xe vào danh sách yêu thích
    updated = [...saved, car];
  }

  localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
  setIsFavorite(!isFavorite);
};

  return (
    <div
      onClick={() => {
        navigate(`/car-details/${car._id}`);
        scrollTo(0, 0);
      }}
      className="relative overflow-hidden transition-transform duration-500 bg-white shadow-lg cursor-pointer group rounded-2xl hover:-translate-y-2 hover:shadow-2xl"
    >
      {/* Image Section */}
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

        {/* Favorite Heart Icon */}
        <button
          onClick={toggleFavorite}
          className="absolute flex items-center justify-center w-8 h-8 transition-colors rounded-full shadow top-4 right-4 bg-white/80 hover:bg-white"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={isFavorite ? 'red' : 'none'}
            stroke="currentColor"
            strokeWidth={2}
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 
                 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 
                 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 
                 6.86-8.55 11.54L12 21.35z"
            />
          </svg>
        </button>
      </div>

      {/* Details Section */}
      <div className="p-4 md:p-5">
        <h3 className="text-lg font-semibold text-gray-800 md:text-xl">
          {car.brand} {car.model}
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          {car.category} • {car.year}
        </p>

        {/* Features Grid */}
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

        {/* Price + Rental Button */}
        <div className="flex items-center justify-between mt-5">
          <div className="text-lg font-bold text-gray-800 md:text-xl">
            {currency}{car.pricePerDay}
            <span className="text-sm text-gray-500"> /day</span>
          </div>
          <button
            onClick={() => navigate(`/car-details/${car._id}`)}
            className="px-4 py-2 text-sm font-medium text-white transition bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            Rent Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
