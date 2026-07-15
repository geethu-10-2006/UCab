import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import "./Dashboard.css";


const Dashboard = () => {


  const [user,setUser] = useState(null);

  const navigate = useNavigate();
  const [loading,setLoading] = useState(true);




  useEffect(()=>{


    const fetchUser = async()=>{


      const token = localStorage.getItem("token");



      if(!token){

        navigate("/");

        return;

      }





      try{


        const res = await fetch(

          "http://localhost:5000/api/users/profile",

          {

            headers:{

              Authorization:`Bearer ${token}`

            }

          }

        );



        const data = await res.json();



        if(data.user){


          setUser(data.user);
setLoading(false);

        }else{


          localStorage.removeItem("token");

          navigate("/");


        }



      }catch(error){


        console.log(error);
setLoading(false);

      }



    };



    fetchUser();


  },[navigate]);


if(loading){

  return <Loader />;

}




  return(


    <>


    <Navbar />



    <div className="dashboard">



      <motion.div

      className="welcome-card"


      initial={{opacity:0,y:50}}

      animate={{opacity:1,y:0}}


      >




        <h1>

          Welcome to 🚖 UCab

        </h1>



        {

        user &&

        <p>

          Hello {user.name}, Ready for your next ride?

        </p>

        }

<div className="dashboard-stats">


  <div className="dash-stat-card">

    🚖

    <h3>
      Total Trips
    </h3>

    <p>
      12
    </p>

  </div>




  <div className="dash-stat-card">

    💰

    <h3>
      Total Spent
    </h3>

    <p>
      ₹2400
    </p>

  </div>




  <div className="dash-stat-card">

    ⭐

    <h3>
      Rating
    </h3>

    <p>
      5.0
    </p>

  </div>


</div>


        <div className="dashboard-buttons">


          <button

          onClick={()=>navigate("/bookcab")}

          >

            🚕 Book Ride

          </button>





          <button

          onClick={()=>navigate("/mybookings")}

          >

            📋 My Trips

          </button>



        </div>



      </motion.div>





    </div>


    </>


  );


};


export default Dashboard;