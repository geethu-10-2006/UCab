import  { useState } from "react";
import axios from "axios";

function Booking() {

  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [fare, setFare] = useState("");

  const handleBooking = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:5000/api/bookings/book",
        {
          pickup,
          drop,
          fare
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

console.log("SERVER RESPONSE:", response.data);
      alert("Booking Successful");

    } catch(error) {

      console.log(error.response.data);
      alert("Booking Failed");

    }
  };


  return (
    <div>

      <h2>Create Booking</h2>

      <input
        placeholder="Pickup"
        value={pickup}
        onChange={(e)=>setPickup(e.target.value)}
      />

      <input
        placeholder="Drop"
        value={drop}
        onChange={(e)=>setDrop(e.target.value)}
      />

      <input
        placeholder="Fare"
        value={fare}
        onChange={(e)=>setFare(e.target.value)}
      />

      <button onClick={handleBooking}>
        Book Ride
      </button>

    </div>
  );
}

export default Booking;