import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import BookCab from "./pages/BookCab";
import MyBookings from "./pages/MyBookings";
import Home from "./pages/Home";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminDashboard from "./pages/AdminDashboard";
import NotFound from "./pages/NotFound";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="*" element={<NotFound />} />
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>


<Route
  path="/bookcab"
  element={
    <ProtectedRoute>
      <BookCab />
    </ProtectedRoute>
  }
/>


<Route
  path="/mybookings"
  element={
    <ProtectedRoute>
      <MyBookings />
    </ProtectedRoute>
  }
/>
<Route path="/admin" element={<AdminDashboard />} />
<Route path="/home" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
  
}

export default App;