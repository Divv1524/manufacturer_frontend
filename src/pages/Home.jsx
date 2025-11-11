import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <>
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Welcome, Manufacturer</h1>
        <p>Select an option below:</p>

        <div style={{ display: "flex", justifyContent: "center", gap: "30px", marginTop: "40px" }}>
          <button
            style={{ padding: "20px 40px", background: "#198754", color: "white", borderRadius: "10px" }}
            onClick={() => navigate("/add-device")}
          >
            🧰 Add Device
          </button>

          <button
            style={{ padding: "20px 40px", background: "#0d6efd", color: "white", borderRadius: "10px" }}
            onClick={() => navigate("/register-rfid")}
          >
            🪪 Register RFID
          </button>

          <button
            style={{ padding: "20px 40px", background: "#0d6efd", color: "white", borderRadius: "10px" }}
            onClick={() => navigate("/userdevice-register")}
          >
            👤 User Device Registeration
          </button>
        </div>
      </div>
    </>
  );
};

export default Home;
