const Booking = require("../models/Booking");



// CREATE BOOKING

const createBooking = async (req,res)=>{

  try{


    const {

      pickup,

      drop,

      cabType,

      date,

      time,

      fare

    } = req.body;




    const booking = await Booking.create({

      userId:req.user.id,

      pickup,

      drop,

      cabType,

      date,

      time,

      fare,

      status:"Pending"

    });





    res.status(201).json({

      success:true,

      message:"Cab booked successfully",

      booking

    });



  }catch(error){


    res.status(500).json({

      success:false,

      message:error.message

    });


  }


};






// GET USER BOOKINGS


const getMyBookings = async(req,res)=>{


  try{


    const bookings = await Booking.find({

      userId:req.user.id

    }).sort({

      createdAt:-1

    });




    res.status(200).json({

      success:true,

      bookings

    });



  }catch(error){



    res.status(500).json({

      success:false,

      message:error.message

    });



  }


};








// CANCEL BOOKING


const cancelBooking = async(req,res)=>{


  try{



    const booking = await Booking.findById(

      req.params.id

    );




    if(!booking){


      return res.status(404).json({

        success:false,

        message:"Booking not found"

      });


    }





    booking.status="Cancelled";



    await booking.save();





    res.status(200).json({

      success:true,

      message:"Booking cancelled successfully",

      booking

    });





  }catch(error){



    res.status(500).json({

      success:false,

      message:error.message

    });



  }


};









// ADMIN GET ALL BOOKINGS


const getAllBookings = async(req,res)=>{


  try{



    const bookings = await Booking.find()

    .populate(

      "userId",

      "name email phone"

    );





    res.status(200).json({

      success:true,

      bookings

    });





  }catch(error){



    res.status(500).json({

      success:false,

      message:error.message

    });



  }


};









// ADMIN UPDATE BOOKING STATUS


const updateBookingStatus = async(req,res)=>{


  try{



    const {

      status

    } = req.body;





    const booking = await Booking.findById(

      req.params.id

    );





    if(!booking){


      return res.status(404).json({

        success:false,

        message:"Booking not found"

      });


    }






    booking.status = status;



    await booking.save();






    res.status(200).json({

      success:true,

      message:"Booking status updated successfully",

      booking

    });





  }catch(error){



    res.status(500).json({

      success:false,

      message:error.message

    });



  }


};







module.exports = {


  createBooking,

  getMyBookings,

  cancelBooking,

  getAllBookings,

  updateBookingStatus


};