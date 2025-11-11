import React, { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";

const UserDeviceRegistration = () => {
  const [formData, setFormData] = useState({
    charge_point_id: "",
    buyer_name: "",
    buyer_email: "",
    buyer_mobile_number: "",
    purchase_date: "",
    notes: "",
    otp: "",
  });

  const [otpSent, setOtpSent] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Send OTP to buyer's mobile
  const handleSendOtp = async () => {
    if (!formData.buyer_mobile_number) {
      toast.error("Please enter mobile number first!");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/send_buyer_otp",
        {
          mobile_number: formData.buyer_mobile_number,
          buyer_name: formData.buyer_name,
          charge_point_id: formData.charge_point_id,
        },
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      );

      if (response.data.status) {
        toast.success("📩 OTP sent successfully!");
        setOtpSent(true);
      } else {
        toast.error("Failed to send OTP");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error while sending OTP");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.charge_point_id || !formData.buyer_name) {
      toast.error("Please fill in all required fields.");
      return;
    }

    if (!formData.otp) {
      toast.error("Please enter OTP");
      return;
    }

    try {
      const formDataToSend = new URLSearchParams();
      formDataToSend.append("charge_point_id", formData.charge_point_id);
      formDataToSend.append("buyer_name", formData.buyer_name);
      formDataToSend.append("buyer_email", formData.buyer_email || "");
      formDataToSend.append(
        "buyer_mobile_number",
        formData.buyer_mobile_number
      );
      formDataToSend.append("purchase_date", formData.purchase_date || "");
      formDataToSend.append("notes", formData.notes || "");
      formDataToSend.append("otp", formData.otp);

      const response = await axios.post(
        "http://localhost:5000/api/register_pending_user",
        formDataToSend,
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      );
      if (response.status === 200 || response.status === 201) {
        toast.success("✅ User registered successfully!");
        window.location.href = "/success?type=user";
      } else {
        toast.error("Failed to register user");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error while registering user");
    }
  };

  return (
    <>
      <div
        style={{
          maxWidth: "800px",
          margin: "40px auto",
          padding: "30px",
          background: "white",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          borderRadius: "10px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            color: "#0d6efd",
            marginBottom: "30px",
          }}
        >
          👥 User Device Registration
        </h2>

        <form onSubmit={handleSubmit}>
          {/* --- USER DEVICE INFO SECTION --- */}
          <div style={{ marginBottom: "30px" }}>
            <h3
              style={{
                borderBottom: "2px solid #0d6efd",
                paddingBottom: "5px",
                marginBottom: "20px",
              }}
            >
              User & Charge Point Information
            </h3>

            <div style={styles.formGrid}>
              <div style={styles.field}>
                <label>Charge Point ID *</label>
                <input
                  type="number"
                  name="charge_point_id"
                  value={formData.charge_point_id}
                  onChange={handleChange}
                  placeholder="Enter Charge Point ID"
                />
              </div>

              <div style={styles.field}>
                <label>Buyer Name *</label>
                <input
                  type="text"
                  name="buyer_name"
                  value={formData.buyer_name}
                  onChange={handleChange}
                  placeholder="Enter buyer name"
                />
              </div>

              <div style={styles.field}>
                <label>Buyer Email</label>
                <input
                  type="email"
                  name="buyer_email"
                  value={formData.buyer_email}
                  onChange={handleChange}
                  placeholder="Enter buyer email"
                />
              </div>

              <div style={styles.field}>
                <label>Buyer Mobile Number</label>
                <input
                  type="text"
                  name="buyer_mobile_number"
                  value={formData.buyer_mobile_number}
                  onChange={handleChange}
                  placeholder="Enter mobile number"
                />
              </div>

              <div style={styles.field}>
                <label>Purchase Date</label>
                <input
                  type="date"
                  name="purchase_date"
                  value={formData.purchase_date}
                  onChange={handleChange}
                />
              </div>

              <div style={{ ...styles.field, position: "relative" }}>
                <label>OTP</label>
                <div
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <input
                    type="number"
                    name="otp"
                    value={formData.otp}
                    onChange={handleChange}
                    placeholder="Enter OTP"
                    style={{
                      flex: 1,
                      padding: "10px",
                      borderRadius: "6px",
                      border: "1px solid #ccc",
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleSendOtp}
                    disabled={otpSent}
                    style={{
                      background: otpSent ? "#6c757d" : "#198754",
                      color: "white",
                      padding: "10px 20px",
                      border: "none",
                      borderRadius: "6px",
                      cursor: otpSent ? "not-allowed" : "pointer",
                      fontSize: "14px",
                    }}
                  >
                    {otpSent ? "OTP Sent ✓" : "Send OTP"}
                  </button>
                </div>
              </div>

              <div style={{ gridColumn: "1 / span 2" }}>
                <label>Notes</label>
                <textarea
                  name="notes"
                  rows="4"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Enter remarks or comments"
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "6px",
                  }}
                />
              </div>
            </div>
          </div>

          {/* --- SUBMIT BUTTON --- */}
          <div style={{ textAlign: "center", marginTop: "30px" }}>
            <button
              type="submit"
              style={{
                background: "#0d6efd",
                color: "white",
                padding: "12px 40px",
                border: "none",
                borderRadius: "8px",
                fontSize: "16px",
                cursor: "pointer",
                transition: "background 0.3s",
              }}
              onMouseOver={(e) => (e.target.style.background = "#0b5ed7")}
              onMouseOut={(e) => (e.target.style.background = "#0d6efd")}
            >
              🚀 Register User
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

// Inline styles for clean layout
const styles = {
  formGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
  },
};

export default UserDeviceRegistration;
