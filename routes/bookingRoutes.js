const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const {
  createBooking,
  getMyBookings,
  cancelBooking,
  getAllBookings
} = require("../controllers/bookingController");


// Test Route
router.get("/", (req,res)=>{

  res.json({

    success:true,

    message:"Booking route working"

  });

});


// Create Booking
router.post(
  "/book",
  protect,
  createBooking
);


// User Bookings
router.get(
  "/my",
  protect,
  getMyBookings
);


// Admin All Bookings
router.get(
  "/all",
  protect,
  admin,
  getAllBookings
);


// Cancel Booking
router.delete(
  "/:id",
  protect,
  cancelBooking
);


module.exports = router;