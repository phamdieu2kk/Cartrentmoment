import React from "react";
import { assets } from "../assets/assets";
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="px-6 mt-40 text-sm text-gray-500 md:px-16 lg:px-24 xl:px-32">
      {/* Top Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
        className="flex flex-wrap items-start justify-between gap-12 pb-10 border-b border-gray-200"
      >
        {/* Logo + Description */}
        <motion.div className="max-w-80">
          <motion.img
            src={assets.logo}
            alt="logo"
            className="h-8 md:h-9"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          />
          <motion.p
            className="mt-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Premium car rental service with a wide selection of luxury and
            everyday vehicles for all your driving needs.
          </motion.p>
          <motion.div
            className="flex items-center gap-3 mt-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
          >
            <a href="#"><img src={assets.facebook_logo} className="w-5 h-5" alt="fb" /></a>
            <a href="#"><img src={assets.instagram_logo} className="w-5 h-5" alt="ig" /></a>
            <a href="#"><img src={assets.twitter_logo} className="w-5 h-5" alt="tw" /></a>
            <a href="#"><img src={assets.gmail_logo} className="w-5 h-5" alt="mail" /></a>
          </motion.div>
        </motion.div>

        {/* Quick Links / Resources / Contact */}
        <motion.div 
        
         initial={{ opacity: 0, y:20 }}
            whileInView={{ opacity: 1, y:0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-8">
          {/* Quick Links */}
          <div>
            <h2 className="text-base font-medium text-gray-800 uppercase">Quick Links</h2>
            <ul className="mt-3 flex flex-col gap-1.5">
              <li><a href="#">Home</a></li>
              <li><a href="#">Browse Cars</a></li>
              <li><a href="#">List Your Car</a></li>
              <li><a href="#">About Us</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h2 className="text-base font-medium text-gray-800 uppercase">Resources</h2>
            <ul className="mt-3 flex flex-col gap-1.5">
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Insurance</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-base font-medium text-gray-800 uppercase">Contact</h2>
            <ul className="mt-3 flex flex-col gap-1.5">
              <li>1234 Luxury Drive</li>
              <li>San Francisco, CA 94107</li>
              <li>+1 234 567 890</li>
              <li>info@example.com</li>
            </ul>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom Section */}
      <motion.div 
       initial={{ opacity: 0, y:10 }}
            whileInView={{ opacity: 1, y:0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
      className='flex flex-col items-center justify-between gap-2 py-5 md:flex-row'>
        <p>{new Date().getFullYear()} Brand. All rights reserved.</p>
        <ul className='flex items-center gap-4'>
          <li><a href="#">Privacy</a></li>
          <li>|</li>
          <li><a href="#">Terms</a></li>
          <li>|</li>
          <li><a href="#">Cookies</a></li>
        </ul>
      </motion.div>
    </footer>
  );
};

export default Footer;
