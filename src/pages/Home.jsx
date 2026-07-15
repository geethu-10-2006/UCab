import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "./Home.css";


const Home = () => {


  const navigate = useNavigate();



  return (


    <div className="home-container">



      <motion.div

      className="hero"

      initial={{
        opacity:0,
        y:50
      }}

      animate={{
        opacity:1,
        y:0
      }}

      transition={{
        duration:0.8
      }}

      >



        <h1>

          Move Smarter With 🚖 UCab

        </h1>




        <p>

          Fast, safe and comfortable rides at your fingertips.

        </p>




        <button

        onClick={()=>navigate("/bookcab")}

        >

          Book Your Ride

        </button>



      </motion.div>






      <div className="features">



        <div className="feature-card">

          🚕


          <h3>

            Quick Pickup

          </h3>


          <p>

            Get rides whenever you need.

          </p>


        </div>





        <div className="feature-card">

          🛡️


          <h3>

            Safe Journey

          </h3>


          <p>

            Secure and reliable travel.

          </p>


        </div>





        <div className="feature-card">

          💰


          <h3>

            Affordable Fare

          </h3>


          <p>

            Best pricing for every ride.

          </p>


        </div>



      </div>



    </div>


  );

};


export default Home;