import React from "react";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <p>© {new Date().getFullYear()} Manufacturer Portal | All Rights Reserved</p>
    </footer>
  );
};

const styles = {
  footer: {
    background: "#f8f9fa",
    color: "#333",
    textAlign: "center",
    padding: "15px 0",
    marginTop: "50px",
    fontSize: "14px",
    borderTop: "1px solid #ddd",
  },
};

export default Footer;
