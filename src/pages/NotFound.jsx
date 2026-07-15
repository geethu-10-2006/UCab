import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "./NotFound.css";


const NotFound = () => {


  const navigate = useNavigate();



  return (


    <div className="notfound-container">



      <motion.div

      className="notfound-card"


      initial={{
        opacity:0,
        scale:.7
      }}


      animate={{
        opacity:1,
        scale:1
      }}


      >



        <h1>

          404

        </h1>



        <h2>

          Ride Not Found 🚖

        </h2>




        <p>

          Sorry, this UCab route does not exist.

        </p>




        <button

        onClick={()=>navigate("/dashboard")}

        >

          Go To Dashboard

        </button>



      </motion.div>



    </div>


  );


};


export default NotFound;