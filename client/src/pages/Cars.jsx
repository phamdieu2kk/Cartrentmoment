import React, { useState, useEffect } from 'react';
import Title from '../components/Title';
import { assets } from '../assets/assets';
import CarCard from '../components/CarCard';
import { useSearchParams } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';

const Cars = () => {
  const [searchParams] = useSearchParams();
  const pickupLocation = searchParams.get('pickupLocation');
  const pickupDate = searchParams.get('pickupDate');
  const returnDate = searchParams.get('returnDate');

  const { cars, axios } = useAppContext();
  const [input, setInput] = useState('');
  const [filteredCars, setFilteredCars] = useState([]);
  const isSearchData = pickupLocation && pickupDate && returnDate;

  // Check availability API
  const searchCarAvailability = async () => {
    try {
      const { data } = await axios.post('/api/bookings/check-availability', {
        location: pickupLocation,
        pickupDate,
        returnDate,
      });
      if (data.success) {
        setFilteredCars(data.availableCars);
        if (data.availableCars.length === 0) toast('No cars available');
      }
    } catch (err) {
      toast.error(err.message || 'Failed to fetch cars');
    }
  };

  // Filter by input
  const applyFilter = () => {
    if (!cars || cars.length === 0) return;
    if (input.trim() === '') {
      setFilteredCars(cars);
      return;
    }
    const filtered = cars.filter((car) =>
      ['brand', 'model', 'category', 'transmission'].some((key) =>
        car[key].toLowerCase().includes(input.toLowerCase())
      )
    );
    setFilteredCars(filtered);
  };

  useEffect(() => {
    if (isSearchData) searchCarAvailability();
    else setFilteredCars(cars);
  }, [cars, isSearchData]);

  useEffect(() => {
    if (!isSearchData) applyFilter();
  }, [input, cars, isSearchData]);

  return (
    <div>
      {/* Header & Search */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 , ease:'easeOut'}}
        className="flex flex-col items-center py-20 bg-light max-md:px-4"
      >
        <Title
          title="Available Cars"
          subTitle="Browse our selection of premium vehicles available for your next adventure"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex items-center w-full h-12 px-4 mt-6 bg-white rounded-full shadow max-w-140"
        >
          <img src={assets.search_icon} alt="search" className="w-4.5 h-4.5 mr-2" />
          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            type="text"
            placeholder="Search by make, model, or features"
            className="w-full h-full text-gray-500 outline-none"
          />
          <img
            src={assets.filter_icon}
            alt="filter"
            className="w-4.5 h-4.5 ml-2 cursor-pointer"
          />
        </motion.div>
      </motion.div>

      {/* Car List */}
      <motion.div 
       initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 , delay:0.6}}
      className="px-6 mt-10 md:px-16 lg:px-24 xl:px-32">
        <p
         
          className="mx-auto text-gray-500 xl:px-20 max-w-7xl"
        >
          Showing {filteredCars.length} Cars
        </p>

        <div className="grid grid-cols-1 gap-8 mx-auto mt-4 sm:grid-cols-2 lg:grid-cols-3 xl:px-20 max-w-7xl">
          {filteredCars.map((car, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <CarCard car={car} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Cars;
