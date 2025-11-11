import React, { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";

const API_BASE = "http://localhost:5000/api"; // ✅ change to localhost if testing locally

const RegisterRFID = () => {
  const [step, setStep] = useState(1); // Step 1: Send OTP, Step 2: Verify OTP + Register RFID
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [rfidTag, setRfidTag] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Helper to normalize mobile format
  const formatMobile = (number) => {
    const cleaned = number.trim();
    if (cleaned.startsWith("+91")) return cleaned;
    if (/^\d{10}$/.test(cleaned)) return `+91${cleaned}`;
    return cleaned; // return as-is for debugging if invalid
  };

  // ✅ Step 1: Send OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    const cleanedMobile = formatMobile(mobile);

    if (!/^\+91\d{10}$/.test(cleanedMobile)) {
      toast.error("Please enter a valid 10-digit mobile number");
      return;
    }

    if (!rfidTag.trim()) {
      toast.error("Please enter RFID Tag ID");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(
        `${API_BASE}/send_rfid_otp`,
        {
          mobile_number: cleanedMobile,
          rfid_tag: rfidTag.trim(),
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      if (res.data.status) {
        toast.success(res.data.message || "OTP sent successfully!");
        setStep(2);
      } else {
        toast.error(res.data.message || "Failed to send OTP");
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
      toast.error(error.response?.data?.message || "Error sending OTP");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Step 2: Link RFID
  const handleLinkRfid = async (e) => {
    e.preventDefault();
    const cleanedMobile = formatMobile(mobile);

    if (!otp.trim() || !rfidTag.trim()) {
      toast.error("Please enter both OTP and RFID Tag");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(
        `${API_BASE}/link-rfid`,
        {
          mobile: cleanedMobile,
          rfid_tag: rfidTag.trim(),
          otp: otp.trim(),
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      if (res.status === 200 || res.status === 201 || res.data.status) {
        toast.success(res.data.message || "RFID linked successfully!");
        window.location.href = "/success?type=rfid";
      } else {
        toast.error(res.data.message || "Failed to link RFID");
      }
    } catch (error) {
      console.error("Error linking RFID:", error);
      toast.error(error.response?.data?.message || "Error linking RFID");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Register RFID</h2>

      {/* Step 1: Send OTP */}
      {step === 1 && (
        <form onSubmit={handleSendOtp}>
          <label>Mobile Number</label>
          <input
            type="text"
            placeholder="Enter mobile number (e.g. +919876543210)"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            style={styles.input}
          />

          <label>RFID Tag ID</label>
          <input
            type="text"
            placeholder="Enter RFID Tag ID"
            value={rfidTag}
            onChange={(e) => setRfidTag(e.target.value)}
            style={styles.input}
          />

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Sending..." : "Send OTP"}
          </button>
        </form>
      )}

      {/* Step 2: Verify OTP & Register */}
      {step === 2 && (
        <form onSubmit={handleLinkRfid}>
          <label>Enter OTP</label>
          <input
            type="text"
            placeholder="Enter 6-digit OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            maxLength="6"
            style={styles.input}
          />

          <label>RFID Tag ID</label>
          <input
            type="text"
            placeholder="Enter RFID Tag ID"
            value={rfidTag}
            onChange={(e) => setRfidTag(e.target.value)}
            style={styles.input}
          />

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Registering..." : "Register RFID"}
          </button>

          <button
            type="button"
            onClick={() => setStep(1)}
            style={styles.secondaryButton}
            disabled={loading}
          >
            Back
          </button>
        </form>
      )}
    </div>
  );
};

// ✅ Inline Styling
const styles = {
  container: {
    maxWidth: "420px",
    margin: "60px auto",
    padding: "30px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    backgroundColor: "#fff",
  },
  title: {
    textAlign: "center",
    marginBottom: "25px",
    color: "#0d6efd",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0 15px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "16px",
  },
  button: {
    width: "100%",
    background: "#0d6efd",
    color: "#fff",
    padding: "10px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
  },
  secondaryButton: {
    width: "100%",
    marginTop: "10px",
    background: "#6c757d",
    color: "#fff",
    padding: "10px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
  },
};

export default RegisterRFID;
