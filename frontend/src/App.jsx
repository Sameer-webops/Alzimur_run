import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./Pages/Home";
import Register from "./Pages/Register";
import Login from "./Pages/Login";
// import OTP from "./pages/OTP";
import Profile from "./Pages/Profile";
// import Purchase from "./pages/Purchase";
// import Admin from "./pages/Admin";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div className="min-h-screen bg-gray-100">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          {/* <Route path="/otp" element={<OTP />} /> */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          {/* <Route path="/purchase" element={<Purchase />} /> */}
          {/* <Route path="/admin" element={<Admin />} /> */}
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
