import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { assets } from '../assets/assets'
import Loader from '../components/Loader'
import { useAppContext } from '../context/AppContext'
import { toast } from 'react-hot-toast'
import { motion } from 'framer-motion'

const currency = import.meta.env.VITE_CURRENCY

const CarDetails = () => {
  const { id } = useParams()
  const {
    cars,
    axios,
    pickupDate,
    setPickupDate,
    returnDate,
    setReturnDate
  } = useAppContext()

  const navigate = useNavigate()
  const [car, setCar] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    setCar(cars.find((c) => c._id === id))
  }, [cars, id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      const { data } = await axios.post('/api/bookings/create', {
        car: id,
        pickupDate,
        returnDate
      })
      if (data.success) {
        toast.success(data.message)
        navigate('/my-bookings')
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    } finally {
      setIsLoading(false)
    }
  }

  return car ? (
    <div
      
      className="px-6 mt-16 md:px-16 lg:px-24 xl:px-32"
    >
      {/* Back button */}
      <button
      
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 mb-6 text-gray-500 cursor-pointer"
      >
        <img
          src={assets.arrow_icon}
          alt="back"
          className="rotate-180 opacity-65"
        />
        Back to all cars
      </button>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-12">
        {/* Left: Car Image & Details */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2"
        >
          <motion.img
            initial={{scale:0.98,  opacity: 0 }}
            whileInView={{scale:1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            src={car.image}
            alt=""
            className="object-cover w-full h-auto mb-6 shadow-md md:max-h-100 rounded-xl"
          />

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Car Title */}
            <div>
              <h1 className="text-3xl font-bold">
                {car.brand} {car.model}
              </h1>
              <p className="text-lg text-gray-500">
                {car.category} • {car.year}
              </p>
            </div>

            <hr className="my-6 border-borderColor" />

            {/* Car Specs */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { icon: assets.users_icon, text: `${car.seating_capacity} Seats` },
                { icon: assets.fuel_icon, text: car.fuel_type },
                { icon: assets.car_icon, text: car.transmission },
                { icon: assets.location_icon, text: car.location }
              ].map(({ icon, text }) => (
                <motion.div
                  key={text}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center p-4 rounded-lg bg-light"
                >
                  <img src={icon} alt="" className="h-5 mb-2" />
                  {text}
                </motion.div>
              ))}
            </div>

            {/* Description */}
            <div>
              <h1 className="mb-3 text-xl font-medium">Description</h1>
              <p className="text-gray-500">
                {car.description || 'No description available.'}
              </p>
            </div>

            {/* Features */}
            <div>
              <h1 className="mb-3 text-xl font-medium">Features</h1>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {[
                  '360 Camera',
                  'Bluetooth',
                  'GPS',
                  'Heated Seats',
                  'Rear View Mirror'
                ].map((item) => (
                  <li key={item} className="flex items-center text-gray-500">
                    <img src={assets.check_icon} className="h-4 mr-2" alt="" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: Booking Form */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          onSubmit={handleSubmit}
          className="sticky p-6 space-y-6 text-gray-500 shadow-lg h-max top-18 rounded-xl"
        >
          <p className="flex items-center justify-between text-2xl font-semibold text-gray-800">
            {currency}
            {car.pricePerDay}
            <span className="text-base font-normal text-gray-400">per day</span>
          </p>

          <hr className="my-6 border-borderColor" />

          <div className="flex flex-col gap-2">
            <label htmlFor="pickup-date">Pickup Date</label>
            <input
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
              type="date"
              id="pickup-date"
              required
              min={new Date().toISOString().split('T')[0]}
              className="px-3 py-2 border rounded-lg border-borderColor"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="return-date">Return Date</label>
            <input
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              type="date"
              id="return-date"
              required
              min={pickupDate || new Date().toISOString().split('T')[0]}
              className="px-3 py-2 border rounded-lg border-borderColor"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 font-medium text-white transition-all cursor-pointer bg-primary hover:bg-primary-dull rounded-xl disabled:opacity-60"
          >
            {isLoading ? 'Booking...' : 'Book Now'}
          </button>
          <p className="text-sm text-center">No credit card required to reserve</p>
        </motion.form>
      </div>
    </div>
  ) : (
    <Loader />
  )
}

export default CarDetails
