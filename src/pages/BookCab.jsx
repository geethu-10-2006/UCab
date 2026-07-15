import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import "./BookCab.css";


const BookCab = () => {


  const navigate = useNavigate();


  const [pickup,setPickup] = useState("");

  const [drop,setDrop] = useState("");

  const [cabType,setCabType] = useState("Mini");

  const [date,setDate] = useState("");

  const [time,setTime] = useState("");





  const calculateFare = () => {


    if(cabType==="Mini")
      return 150;


    if(cabType==="Sedan")
      return 250;


    if(cabType==="SUV")
      return 400;


    return 150;


  };






  const handleBooking = async(e)=>{


    e.preventDefault();



    const token = localStorage.getItem("token");



    if(!token){

      alert("Please Login First");

      navigate("/");

      return;

    }




    try{


      const response = await fetch(

        "http://localhost:5000/api/bookings/book",

        {

          method:"POST",

          headers:{

            "Content-Type":"application/json",

            Authorization:`Bearer ${token}`

          },


          body:JSON.stringify({

            pickup,

            drop,

            cabType,

            date,

            time,

            fare:calculateFare()

          })


        }

      );




      const data = await response.json();




      if(data.success){


        toast.success("🚖 Ride Confirmed Successfully!");


        navigate("/mybookings");



      }else{


        alert(data.message);


      }



    }catch(error){


      console.log(error);


     toast.error("Booking Failed!");


    }



  };







  return(


    <div className="book-container">



      <motion.h2

      initial={{opacity:0,y:-30}}

      animate={{opacity:1,y:0}}

      >

        🚖 Book Your Ride

      </motion.h2>





      <motion.form

      className="book-card"

      onSubmit={handleBooking}


      initial={{opacity:0,scale:.8}}

      animate={{opacity:1,scale:1}}


      >




        <input

        placeholder="Pickup Location"

        value={pickup}

        onChange={(e)=>setPickup(e.target.value)}

        />




        <input

        placeholder="Drop Location"

        value={drop}

        onChange={(e)=>setDrop(e.target.value)}

        />





        <input

        type="date"

        value={date}

        onChange={(e)=>setDate(e.target.value)}

        />





        <input

        type="time"

        value={time}

        onChange={(e)=>setTime(e.target.value)}

        />





        <select

        value={cabType}

        onChange={(e)=>setCabType(e.target.value)}

        >


          <option>Mini</option>

          <option>Sedan</option>

          <option>SUV</option>


        </select>





        <h3>

          Fare : ₹{calculateFare()}

        </h3>





        <button

        className="book-btn"

        type="submit"

        >

          Confirm Booking 🚕

        </button>




      </motion.form>




    </div>


  );


};


export default BookCab;