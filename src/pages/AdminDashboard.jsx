import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import Loader from "../components/Loader";
import "./AdminDashboard.css";


const AdminDashboard = () => {


  const [bookings, setBookings] = useState([]);

  const [loading, setLoading] = useState(true);




  useEffect(() => {


    const loadBookings = async () => {


      try {


        const token = localStorage.getItem("token");


        const response = await axios.get(

          "http://localhost:5000/api/bookings/all",

          {

            headers: {

              Authorization: `Bearer ${token}`

            }

          }

        );



        setBookings(response.data.bookings || []);


        setLoading(false);



      } catch(error) {


        console.log(

          "Admin Error:",

          error.response?.data || error.message

        );


        setLoading(false);


      }


    };


    loadBookings();


  }, []);






  const revenue = bookings.reduce(

    (total,item)=> total + item.fare,

    0

  );







  const updateStatus = async(id,status)=>{


    try{


      const token = localStorage.getItem("token");



      await axios.put(


        `http://localhost:5000/api/bookings/status/${id}`,

        {

          status

        },

        {

          headers:{

            Authorization:`Bearer ${token}`

          }

        }


      );



      alert("Status Updated Successfully 🚖");



      window.location.reload();



    }catch(error){


      console.log(

        error.response?.data || error.message

      );


      alert("Status Update Failed");


    }


  };







  if(loading){

    return <Loader />;

  }







  return(


    <div className="admin-container">





      <motion.h1

      initial={{

        opacity:0,

        y:-40

      }}


      animate={{

        opacity:1,

        y:0

      }}

      >

        👨‍💼 UCab Admin Dashboard

      </motion.h1>








      <div className="stats">





        <div className="stat-card">


          🚖


          <h3>

            Total Rides

          </h3>


          <h2>

            {bookings.length}

          </h2>


        </div>






        <div className="stat-card">


          👥


          <h3>

            Total Users

          </h3>


          <h2>

            {bookings.length}

          </h2>


        </div>






        <div className="stat-card">


          💰


          <h3>

            Revenue

          </h3>


          <h2>

            ₹{revenue}

          </h2>


        </div>





      </div>








      <div className="admin-list">





      {


        bookings.length===0 ?


        (


          <h2>

            No Bookings Found

          </h2>


        )



        :



        bookings.map((booking)=>(




          <motion.div



          className="admin-card"



          key={booking._id}





          initial={{

            opacity:0,

            scale:.8

          }}





          animate={{

            opacity:1,

            scale:1

          }}




          >





            <h2>

              🚕 Ride Details

            </h2>






            <p>

              👤 User:

              {" "}

              {booking.userId}

            </p>






            <p>

              📍 Pickup:

              {" "}

              {booking.pickup}

            </p>






            <p>

              📍 Drop:

              {" "}

              {booking.drop}

            </p>






            <p>

              🚘 Cab:

              {" "}

              {booking.cabType}

            </p>






            <p>

              💰 Fare:

              {" "}

              ₹{booking.fare}

            </p>






            <p>

              Status:

            </p>





            <span>

              {booking.status}

            </span>







            <select


            value={booking.status}


            onChange={(e)=>

              updateStatus(

                booking._id,

                e.target.value

              )

            }


            >


              <option>

                Pending

              </option>


              <option>

                Confirmed

              </option>


              <option>

                Completed

              </option>


              <option>

                Cancelled

              </option>


            </select>






          </motion.div>




        ))



      }





      </div>






    </div>


  );


};



export default AdminDashboard;