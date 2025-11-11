import React, { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";

const AddDevice = () => {
  const [formData, setFormData] = useState({
    vendor: "",
    model: "",
    serial_number: "",
    box_serial_number: "",
    firmware_version: "",
    iccid: "",
    imsi: "",
    meter_type: "",
    meter_serial_number: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.vendor || !formData.model || !formData.serial_number ||!formData.box_serial_number) {
      toast.error("Please fill in all required fields.");
      return;
    }

    try {
      const formDataToSend = new URLSearchParams();
      Object.keys(formData).forEach(key => {
        formDataToSend.append(key, formData[key]);
      });
      const response = await axios.post("http://localhost:5000/api/register_charge_point", formDataToSend,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

      if (response.status === 200 || response.status === 201) {
        toast.success("Device registered successfully!");
        console.log("Response:", response.data);
        setTimeout(() => {
          window.location.href = "/success?type=device";
        }, 1000);
      } else {
        toast.error("Failed to register device");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error while registering device");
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
        <h2 style={{ textAlign: "center", color: "#0d6efd", marginBottom: "30px" }}>
          🔧 Register New Device
        </h2>

        <form onSubmit={handleSubmit}>
          {/* --- DEVICE INFO SECTION --- */}
          <div style={{ marginBottom: "30px" }}>
            <h3 style={{ borderBottom: "2px solid #0d6efd", paddingBottom: "5px", marginBottom: "20px" }}>
              Device Information
            </h3>

            <div style={styles.formGrid}>
              <div style={styles.field}>
                <label>Vendor *</label>
                <input type="text" name="vendor" value={formData.vendor} onChange={handleChange} placeholder="e.g. Delta Electronics" />
              </div>

              <div style={styles.field}>
                <label>Model *</label>
                <input type="text" name="model" value={formData.model} onChange={handleChange} placeholder="e.g. AC1234" />
              </div>

              <div style={styles.field}>
                <label>Serial Number *</label>
                <input type="text" name="serial_number" value={formData.serial_number} onChange={handleChange} placeholder="Unique device serial number" />
              </div>

              <div style={styles.field}>
                <label>Box Serial Number *</label>
                <input type="text" name="box_serial_number" value={formData.box_serial_number} onChange={handleChange} placeholder="Box serial number" />
              </div>

              <div style={styles.field}>
                <label>Firmware Version</label>
                <input type="text" name="firmware_version" value={formData.firmware_version} onChange={handleChange} placeholder="e.g. v1.0.3" />
              </div>

              <div style={styles.field}>
                <label>ICCID</label>
                <input type="text" name="iccid" value={formData.iccid} onChange={handleChange} placeholder="SIM ICCID number" />
              </div>

              <div style={styles.field}>
                <label>IMSI</label>
                <input type="text" name="imsi" value={formData.imsi} onChange={handleChange} placeholder="SIM IMSI number" />
              </div>

              <div style={styles.field}>
                <label>Meter Type</label>
                <input type="text" name="meter_type" value={formData.meter_type} onChange={handleChange} placeholder="e.g. Smart Meter" />
              </div>

              <div style={styles.field}>
                <label>Meter Serial Number</label>
                <input type="text" name="meter_serial_number" value={formData.meter_serial_number} onChange={handleChange} placeholder="Meter serial number" />
              </div>
            </div>
          </div>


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
              🚀 Register Device
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

// Inline styles for reusable clean design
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
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
    marginTop: "5px",
  },
};

export default AddDevice;
