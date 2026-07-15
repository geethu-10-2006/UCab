const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    pickup: {
      type: String,
      required: true,
    },

    drop: {
      type: String,
      required: true,
    },

    cabType: {
      type: String,
      enum: ["Mini", "Sedan", "SUV"],
      default: "Mini",
    },

    fare: {
      type: Number,
      required: true,
    },

    status: {
      type: String,
      default: "Booked",
    },
    date: {
  type: Date,
  required: true
},

time: {
  type: String,
  required: true
},

status: {
  type: String,
  default: "Pending"
},
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Booking", bookingSchema);