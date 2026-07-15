import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import "./MyBookings.css";


const MyBookings = () => {


  const [bookings,setBookings] = useState([]);
const [search,setSearch] = useState("");

const [filter,setFilter] = useState("All");

const [loading,setLoading] = useState(true);

  const getBookings = async()=>{


    try{


      const token = localStorage.getItem("token");


      const res = await axios.get(

        "http://localhost:5000/api/bookings/my",

        {

          headers:{

            Authorization:`Bearer ${token}`

          }

        }

      );


      setBookings(res.data.bookings || []);

setLoading(false);

    }catch(error){


      console.log(error.response?.data || error.message);

setLoading(false);
    }


  };





  useEffect(()=>{


  const loadBookings = async()=>{

    await getBookings();

  };


  loadBookings();


},[]);







  const cancelBooking = async(id)=>{


    try{


      const token = localStorage.getItem("token");



      const res = await axios.delete(


        `http://localhost:5000/api/bookings/${id}`,

        {

          headers:{

            Authorization:`Bearer ${token}`

          }

        }

      );




      if(res.data.success){


        alert("Ride Cancelled Successfully 🚖");


        getBookings();


      }



    }catch(error){


      console.log(

        "Cancel Error",

        error.response?.data || error.message

      );


      alert("Cancel Failed");


    }


  };


if(loading){

  return <Loader />;

}

const filteredBookings = bookings.filter((booking)=>{


  const matchSearch =

  booking.pickup
  .toLowerCase()
  .includes(search.toLowerCase())

  ||

  booking.drop
  .toLowerCase()
  .includes(search.toLowerCase());



  const matchStatus =

  filter==="All"

  ||

  booking.status===filter;



  return matchSearch && matchStatus;


});

  return(


    <>


    <Navbar />


    <div className="mybooking-container">


      <motion.h1

      initial={{opacity:0,y:-30}}

      animate={{opacity:1,y:0}}

      >

        My Trips 🚖

      </motion.h1>


<div className="filters">


<input

placeholder="Search Pickup / Drop"

value={search}

onChange={(e)=>setSearch(e.target.value)}

/>



<select

value={filter}

onChange={(e)=>setFilter(e.target.value)}

>


<option>All</option>

<option>Pending</option>

<option>Confirmed</option>

<option>Completed</option>

<option>Cancelled</option>


</select>


</div>


      {

      bookings.length===0 ?


      (

        <h2 className="empty">

          No Trips Found

        </h2>

      )


      :


      (

      <div className="booking-list">


      {

      filteredBookings.map((booking)=>(


      <motion.div


      className="booking-card"


      key={booking._id}



      initial={{opacity:0,scale:.8}}


      animate={{opacity:1,scale:1}}



      >



        <h2>

          🚕 {booking.cabType}

        </h2>



        <p>

          📍 {booking.pickup}

        </p>



        <p>

          📍 {booking.drop}

        </p>



        <p>

          💰 ₹{booking.fare}

        </p>



        <p>

          Status :

          <span className={booking.status}>

          {" "}

          {booking.status}

          </span>

        </p>





        {

        booking.status !== "Cancelled" &&


        <button

        onClick={()=>cancelBooking(booking._id)}

        >

          Cancel Ride ❌

        </button>


        }



      </motion.div>



      ))

      }



      </div>

      )

      }




    </div>


    </>


  );


};


export default MyBookings;