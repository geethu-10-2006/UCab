import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";


function Navbar() {


  const navigate = useNavigate();



  const logout = () => {

    localStorage.removeItem("token");

    navigate("/");

  };




  return (


    <nav className="navbar">


      <div className="logo">

        🚖 UCab

      </div>




      <div className="nav-links">


        <Link to="/dashboard">

          Home

        </Link>



        <Link to="/bookcab">

          Book Ride

        </Link>



        <Link to="/mybookings">

          My Trips

        </Link>



        <Link to="/admin">

          Admin

        </Link>




        <button onClick={logout}>

          Logout

        </button>



      </div>



    </nav>


  );

}


export default Navbar;