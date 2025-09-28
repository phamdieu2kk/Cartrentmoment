import React, { useEffect, useState } from 'react';
import { assets } from '../assets/assets';
import Title from '../components/Title';
import { useAppContext } from '../context/AppContext';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';

const MyBookings = () => {
  const { axios, user, currency } = useAppContext();
  const [bookings, setBookings] = useState([]);

  const fetchMyBookings = async () => {
    try {
      const { data } = await axios.get('/api/bookings/user');
      if (data.success) setBookings(data.bookings);
      else toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (user) fetchMyBookings();
  }, [user]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="px-6 mt-16 text-sm md:px-16 lg:px-24 xl:px-32 2xl:px-48 max-w-7xl"
    >
      <Title
        title="My Bookings"
        subTitle="View and manage all your car bookings"
        align="left"
      />

      <div className="mt-6 space-y-6">
        {bookings.map((booking, index) => (
          <motion.div
            key={booking._id}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={{ scale: 1.02, boxShadow: '0 10px 20px rgba(0,0,0,0.12)' }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="grid grid-cols-1 gap-6 p-6 bg-white border rounded-xl md:grid-cols-4 border-borderColor"
          >
            {/* Car Image + Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="md:col-span-1"
            >
              <div className="mb-3 overflow-hidden rounded-lg">
                <img
                  src={booking.car.image}
                  alt=""
                  className="object-cover w-full h-auto aspect-video"
                />
              </div>
              <p className="mt-2 text-lg font-semibold">
                {booking.car.brand} {booking.car.model}
              </p>
              <p className="text-gray-500">
                {booking.car.year} • {booking.car.category} • {booking.car.location}
              </p>
            </motion.div>

            {/* Booking Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-4 md:col-span-2"
            >
              <div className="flex items-center gap-2">
                <p className="px-3 py-1.5 bg-light rounded-full font-medium text-sm">
                  Booking #{index + 1}
                </p>
                <p
                  className={`px-3 py-1 text-xs rounded-full font-medium ${
                    booking.status === 'confirmed'
                      ? 'bg-green-400/20 text-green-600'
                      : 'bg-red-400/20 text-red-600'
                  }`}
                >
                  {booking.status}
                </p>
              </div>

              {/* Rental Period */}
              <div className="flex items-start gap-2">
                <img src={assets.calendar_icon_colored} alt="calendar" className="w-4 h-4 mt-1" />
                <div>
                  <p className="text-xs text-gray-500">Rental Period</p>
                  <p className="font-medium text-gray-700">
                    {booking.pickupDate.split('T')[0]} → {booking.returnDate.split('T')[0]}
                  </p>
                </div>
              </div>

              {/* Pick-up Location */}
              <div className="flex items-start gap-2">
                <img src={assets.location_icon_colored} alt="location" className="w-4 h-4 mt-1" />
                <div>
                  <p className="text-xs text-gray-500">Pick-up Location</p>
                  <p className="font-medium text-gray-700">{booking.car.location}</p>
                </div>
              </div>
            </motion.div>

            {/* Price */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col justify-between gap-4 text-right md:col-span-1"
            >
              <p className="text-xs text-gray-500">Total Price</p>
              <h1 className="text-2xl font-bold text-primary">
                {currency}
                {booking.price}
              </h1>
              <p className="text-xs text-gray-400">Booked on {booking.createdAt.split('T')[0]}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default MyBookings;
