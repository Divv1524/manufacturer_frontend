import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import { ToastContainer } from "react-toastify";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Background from "./components/Background";

import Login from "./pages/Login";
import Home from "./pages/Home";
import AddDevice from "./pages/AddDevice";
import RegisterRFID from "./pages/RegisterRFID";
import VerifyOTP from "./pages/VerifyOTP";
import UserDeviceRegistration from "./pages/UserDeviceRegistration";
import Success from "./pages/Success";

function App() {
  const location = useLocation();

  // Hide Navbar & Footer only on login page
  const hideLayout = location.pathname === "/login";

  return (
    <Background>
      <ToastContainer position="top-center" />

      {/* Navbar (shown on all pages except login) */}
      {!hideLayout && <Navbar />}

      <main style={{ minHeight: "80vh", padding: "20px" }}>
        <Routes>
          {/* Public route */}
          <Route path="/login" element={<Login />} />

          {/* Protected routes */}
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          <Route
            path="/add-device"
            element={
              <ProtectedRoute>
                <AddDevice />
              </ProtectedRoute>
            }
          />

          <Route
            path="/register-rfid"
            element={
              <ProtectedRoute>
                <RegisterRFID />
              </ProtectedRoute>
            }
          />

          <Route
            path="/userdevice-register"
            element={
              <ProtectedRoute>
                <UserDeviceRegistration />
              </ProtectedRoute>
            }
          />

          <Route
            path="/verify-otp"
            element={
              <ProtectedRoute>
                <VerifyOTP />
              </ProtectedRoute>
            }
          />

          <Route
            path="/success"
            element={
              <ProtectedRoute>
                <Success />
              </ProtectedRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Login />} />
        </Routes>
      </main>

      {/* Footer (shown on all pages except login) */}
      {!hideLayout && <Footer />}
    </Background>
  );
}

export default App;
