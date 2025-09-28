import imagekit from "../configs/imageKit.js";
import Car from "../models/Car.js";
import User from "../models/User.js";
import Booking from "../models/Booking.js";
import fs from "fs";

// Change role to owner
export const changeRoleToOwner = async (req, res) => {
  try {
    const { _id } = req.user;
    await User.findByIdAndUpdate(_id, { role: "owner" });
    res.json({ success: true, message: "You are now an owner and can list cars." });
  } catch (error) {
    console.error(error.message);
    res.json({ success: false, message: error.message });
  }
};

// Add a new car
export const addCar = async (req, res) => {
  try {
    const { _id } = req.user;
    const car = JSON.parse(req.body.carData);
    const imageFile = req.file;

    if (!imageFile) {
      return res.json({ success: false, message: "No image uploaded." });
    }

    // Upload image to ImageKit
    const fileBuffer = fs.readFileSync(imageFile.path);
    const response = await imagekit.upload({
      file: fileBuffer,
      fileName: imageFile.originalname,
      folder: "/cars",
    });
    fs.unlinkSync(imageFile.path);

    const imageUrl = imagekit.url({
      path: response.filePath,
      transformation: [
        { width: "400" },
        { quality: "auto" },
        { format: "webp" },
      ],
    });

    const newCar = await Car.create({ ...car, owner: _id, image: imageUrl });

    res.json({ success: true, message: "Car added successfully.", car: newCar });
  } catch (error) {
    console.error(error.message);
    res.json({ success: false, message: error.message });
  }
};

// Get all cars of owner
export const getOwnerCars = async (req, res) => {
  try {
    const { _id } = req.user;
    const cars = await Car.find({ owner: _id });
    res.json({ success: true, cars });
  } catch (error) {
    console.error(error.message);
    res.json({ success: false, message: error.message });
  }
};

// Toggle car availability
export const toggleCarAvailability = async (req, res) => {
  try {
    const { _id } = req.user;
    const { carId } = req.body;

    const car = await Car.findById(carId);
    if (!car) return res.json({ success: false, message: "Car not found." });

    if (car.owner.toString() !== _id.toString())
      return res.json({ success: false, message: "Unauthorized." });

    car.isAvailable = !car.isAvailable;
    await car.save();

    res.json({ success: true, message: "Car availability updated.", car });
  } catch (error) {
    console.error(error.message);
    res.json({ success: false, message: error.message });
  }
};

// Hard delete car
export const deleteCar = async (req, res) => {
  try {
    const { _id } = req.user;
    const { carId } = req.body;

    const car = await Car.findById(carId);
    if (!car) return res.json({ success: false, message: "Car not found." });

    if (car.owner.toString() !== _id.toString())
      return res.json({ success: false, message: "Unauthorized." });

    await Car.findByIdAndDelete(carId);

    res.json({ success: true, message: "Car deleted successfully." });
  } catch (error) {
    console.error(error.message);
    res.json({ success: false, message: error.message });
  }
};


// Dashboard data
export const getDashboardData = async (req, res) => {
  try {
    const { _id, role } = req.user;
    if (role !== "owner") 
        return res.json({ success: false, message: "Unauthorized." });

    const cars = await Car.find({ owner: _id });
    const bookings = await Booking.find({ owner: _id }).populate("car").
    sort({ createdAt: -1 });

    const pendingBookings = await Booking.find({owner: _id, status: "pending"})
    const completedBookings = await Booking.find({owner: _id, status: "confirmed"})

// Calculate monthlyRevenue from bookings where status is confirmed
const monthlyRevenue = bookings.slice().filter(booking => booking.status === 'confirmed').reduce
((acc, booking) => acc + booking.price, 0)

    const dashboardData = {
      totalCars: cars.length,
      totalBookings: bookings.length,
      pendingBookings: pendingBookings.length,
      completedBookings: completedBookings.length,
      recentBookings: bookings.slice(0, 3),
      monthlyRevenue
    };

    res.json({ success: true, dashboardData });
  } catch (error) {
    console.error(error.message);
    res.json({ success: false, message: error.message });
  }
};

// Update owner profile image (ImageKit)
export const updateUserImage = async (req, res) => {
  try {
    const { _id } = req.user;
    const imageFile = req.file;

    if (!imageFile) {
      return res.json({ success: false, message: "No image uploaded." });
    }

    // Upload file buffer to ImageKit
    const fileBuffer = fs.readFileSync(imageFile.path);
    const uploadResponse = await imagekit.upload({
      file: fileBuffer,
      fileName: imageFile.originalname,
      folder: "/users",
    });

    // Delete temp file
    fs.unlinkSync(imageFile.path);

    // Get optimized URL (like in video)
    const image = imagekit.url({
      path: uploadResponse.filePath,
      transformation: [
        { width: "400" },
        { quality: "auto" },
        { format: "webp" },
      ],
    });

    // Save optimized image to user profile
    await User.findByIdAndUpdate(_id, { image });

    // Send response
    res.json({
      success: true,
      message: "Profile image updated.",
      image,
    });
  } catch (error) {
    console.error(error.message);
    res.json({ success: false, message: error.message });
  }
};
