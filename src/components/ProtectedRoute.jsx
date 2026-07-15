import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {

  const token = localStorage.getItem("token");

  console.log("PROTECTED TOKEN:", token);

  return token ? children : <Navigate to="/" />;

};

export default ProtectedRoute;