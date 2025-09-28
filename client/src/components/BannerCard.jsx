// src/components/BannerCard.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { assets } from '../assets/assets';

const BannerCard = () => {
  const bannerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="flex flex-col gap-6 p-6 md:flex-row md:p-12">
      
      {/* Banner 1 */}
      <motion.div
        className="relative flex-1 overflow-hidden rounded-xl bg-gradient-to-r from-blue-400 to-blue-500"
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.8, ease: 'easeOut' }}
        variants={bannerVariants}
      >
        {/* Pattern overlay */}
        <div
          className="absolute inset-0 z-0 opacity-20"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          }}
        ></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center h-full max-w-md p-8 md:p-12">
          <h2 className="mb-4 text-2xl font-bold text-white md:text-4xl">
  The Best Platform for Car Rental
</h2>
          <p className="mb-6 text-base text-white md:text-lg opacity-90">
            Ease of doing a car rental safely and reliably. Of course at a low price.
          </p>
          <button className="px-6 py-4 text-base font-semibold text-blue-600 transition bg-white rounded-xl hover:bg-gray-100 max-w-[200px]">
            Rental Car
          </button>
        </div>

        {/* Car image */}
        <div className="absolute bottom-0 right-0 z-0 pointer-events-none">
          <img
            src={assets.main_car1}
            alt="Car 1"
            className="h-[40%] md:h-[35%] lg:h-[45%] object-contain"
          />
        </div>
      </motion.div>

      {/* Banner 2 */}
      <motion.div
        className="relative flex-1 overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-blue-700"
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
        variants={bannerVariants}
      >
        {/* Pattern overlay */}
        <div
          className="absolute inset-0 z-0 opacity-20"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          }}
        ></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center h-full max-w-md p-8 md:p-12">
          <h2 className="mb-4 text-2xl font-bold text-white md:text-4xl">
  Easy way to rent a car at a low price
</h2>

          <p className="mb-6 text-base text-white md:text-lg opacity-90">
            Providing cheap car rental services and safe and comfortable facilities.
          </p>
          <button className="px-6 py-4 text-base font-semibold text-blue-600 transition bg-white rounded-xl hover:bg-gray-100 max-w-[200px]">
            Rental Car
          </button>
        </div>

        {/* Car image */}
        <div className="absolute bottom-0 right-0 z-0 pointer-events-none">
          <img
            src={assets.main_car2}
            alt="Car 2"
            className="h-[40%] md:h-[35%] lg:h-[45%] object-contain"
          />
        </div>
      </motion.div>

    </div>
  );
};

export default BannerCard;
