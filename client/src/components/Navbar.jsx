// src/components/Navbar.jsx
import React, { useState } from "react";
import { assets, menuLinks } from "../assets/assets";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { toast } from "react-hot-toast";
import { motion } from "framer-motion";

const Navbar = () => {
  const { setShowLogin, user, logout, isOwner, axios, setIsOwner } = useAppContext();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  // Change user role to owner
  const changeRole = async () => {
    try {
      const { data } = await axios.post("/api/owner/change-role");
      if (data?.success) {
        setIsOwner(true);
        toast.success(data.message);
        navigate("/owner");
      } else {
        toast.error(data?.message || "Failed to change role");
      }
    } catch (error) {
      toast.error(error?.message || "Something went wrong");
    }
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`flex items-center justify-between px-6 py-4 border-b ${
        location.pathname === "/" ? "bg-gray-50" : "bg-white"
      }`}
    >
      {/* Logo */}
      <Link to="/">
        <motion.img
          whileHover={{ scale: 1.05 }}
          src={assets.logo}
          alt="logo"
          className="h-8"
        />
      </Link>

      {/* Menu links */}
      <div
        className={`fixed top-16 right-0 w-full h-screen sm:static sm:h-auto sm:w-auto
          flex flex-col sm:flex-row items-start sm:items-center gap-6 p-4 sm:p-0
          transition-transform bg-white sm:bg-transparent
          ${open ? "translate-x-0" : "translate-x-full sm:translate-x-0"}`}
      >
        {menuLinks.map((link, idx) => (
          <Link
            key={idx}
            to={link.path}
            onClick={() => setOpen(false)}
            className="hover:text-primary"
          >
            {link.name}
          </Link>
        ))}

        {/* Search box */}
        <div className="hidden gap-2 px-3 text-sm border border-gray-300 rounded-full lg:flex max-w-56">
          <input
            type="text"
            placeholder="Search products"
            className="w-full py-1.5 bg-transparent outline-none placeholder-gray-500"
          />
          <img src={assets.search_icon} alt="search" />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-4 sm:flex-row">
          <button
            onClick={() => (isOwner ? navigate("/owner") : changeRole())}
            className="px-4 py-2 rounded hover:bg-gray-100"
          >
            {isOwner ? "Dashboard" : "List cars"}
          </button>

          <button
            onClick={() => (user ? logout() : setShowLogin(true))}
            className="px-6 py-2 text-white rounded bg-primary hover:bg-primary-dull"
          >
            {user ? "Logout" : "Login"}
          </button>
        </div>
      </div>

      {/* Mobile Menu Toggle */}
      <button
        className="sm:hidden"
        onClick={() => setOpen(!open)}
        aria-label="Menu"
      >
        <img
          src={open ? assets.close_icon : assets.menu_icon}
          alt="menu toggle"
          className="h-6"
        />
      </button>
    </motion.nav>
  );
};

export default Navbar;
