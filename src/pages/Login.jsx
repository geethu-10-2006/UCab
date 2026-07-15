import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/auth";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import "./Login.css";


const Login = () => {


  const [email,setEmail] = useState("");

  const [password,setPassword] = useState("");


  const navigate = useNavigate();




  const handleLogin = async(e)=>{


    e.preventDefault();



    try{


      const res = await loginUser({

        email,

        password

      });



      localStorage.setItem(

        "token",

        res.data.token

      );



   toast.success("Welcome Back to UCab 🚖");


      navigate("/dashboard");



    }catch(error){


      console.log(

        error.response?.data || error.message

      );


      alert("Login Failed");


    }



  };





  return(



    <div className="login-container">





      <motion.div

      className="login-card"


      initial={{

        opacity:0,

        scale:.8

      }}



      animate={{

        opacity:1,

        scale:1

      }}



      transition={{

        duration:.5

      }}



      >




        <h1>

          🚖 UCab

        </h1>




        <h2>

          Welcome Back

        </h2>





        <form onSubmit={handleLogin}>


          <input

          type="email"

          placeholder="Email Address"

          value={email}

          onChange={(e)=>setEmail(e.target.value)}

          />





          <input

          type="password"

          placeholder="Password"

          value={password}

          onChange={(e)=>setPassword(e.target.value)}

          />





          <button type="submit">

            Login

          </button>



        </form>





        <p>

          New User?


          <span

          onClick={()=>navigate("/register")}

          >

            Create Account

          </span>


        </p>



      </motion.div>




    </div>


  );


};


export default Login;