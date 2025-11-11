import React from "react";

const Background = ({ children }) => {
  return (
    <div style={styles.wrapper}>
      {/* Bubble circles with glassmorphism effect */}
      <div style={{ ...styles.bubble, top: "10%", left: "15%", width: 200, height: 200 }} />
      <div style={{ ...styles.bubble, top: "20%", right: "10%", width: 250, height: 250 }} />
      <div style={{ ...styles.bubble, top: "30%", right: "30%", width: 250, height: 250 }} />
      <div style={{ ...styles.bubble, bottom: "20%", left: "20%", width: 300, height: 300 }} />
      <div style={{ ...styles.bubble, bottom: "10%", right: "25%", width: 180, height: 180 }} />
      <div style={{ ...styles.bubble, top: "60%", left: "85%", width: 220, height: 220 }} />
      <div style={{ ...styles.bubble, top: "10%", left: "90%", width: 160, height: 160 }} />
      <div style={{ ...styles.bubble, top: "50%", right: "85%", width: 160, height: 160 }} />

      {/* Page content */}
      <div style={styles.content}>{children}</div>
    </div>
  );
};

const styles = {
  wrapper: {
    position: "relative",
    minHeight: "100vh",
    width: "100%",
    overflow: "hidden",
    background: "linear-gradient(135deg, #e6f0ff 0%, #f8fbff 100%)",
  },
  content: {
    position: "relative",
    zIndex: 2,
    minHeight: "100vh",
    padding: "20px",
  },
  bubble: {
    position: "absolute",
    borderRadius: "50%",
    background: "rgba(0, 123, 255, 0.15)",
    border: "1px solid rgba(255, 255, 255, 0.3)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 8px 32px rgba(0, 123, 255, 0.1)",
    zIndex: 1,
  },
};

export default Background;