import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import "./Register.css";


const Register = () => {


  const [form,setForm] = useState({

    name:"",
    email:"",
    phone:"",
    password:""

  });



  const navigate = useNavigate();




  const handleChange = (e)=>{


    setForm({

      ...form,

      [e.target.name]:e.target.value

    });


  };






  const handleRegister = async(e)=>{


    e.preventDefault();



    try{


      const response = await fetch(

        "http://localhost:5000/api/users/register",

        {

          method:"POST",

          headers:{

            "Content-Type":"application/json"

          },


          body:JSON.stringify(form)


        }

      );



      const data = await response.json();




      if(data.success){


     toast.success("Account Created Successfully 🚖");


        navigate("/");


      }else{


        alert(data.message || "Registration Failed");


      }



    }catch(error){


      console.log(error);


      alert("Server Error");


    }


  };







  return(


    <div className="register-container">





      <motion.div

      className="register-card"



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

          Create Account

        </h2>






        <form onSubmit={handleRegister}>




          <input

          name="name"

          placeholder="Full Name"

          value={form.name}

          onChange={handleChange}

          />





          <input

          name="email"

          placeholder="Email Address"

          value={form.email}

          onChange={handleChange}

          />






          <input

          name="phone"

          placeholder="Phone Number"

          value={form.phone}

          onChange={handleChange}

          />






          <input

          name="password"

          type="password"

          placeholder="Create Password"

          value={form.password}

          onChange={handleChange}

          />







          <button type="submit">

            Register

          </button>



        </form>





        <p>


          Already have account?



          <span

          onClick={()=>navigate("/")}

          >

            Login

          </span>



        </p>





      </motion.div>




    </div>


  );


};



export default Register;