import React from "react";
import { useLocation } from "react-router-dom";

const Success = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const type = params.get("type");

  return (
    <>
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h1>✅ {type === "device" ? "Device registered successfully!" : "RFID registered successfully!"}</h1>
      </div>
    </>
  );
};

export default Success;
