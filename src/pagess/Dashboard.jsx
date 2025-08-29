import React from "react";
import { useNavigate } from "react-router-dom";

export function Dashboard() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>🚀 Welcome to Our Service</h1>
        <p style={styles.subtext}>Your one-stop destination to book orders quickly and easily!</p>
        <button style={styles.button} onClick={() => navigate("/home")}>
          📦 Book Order
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #f8f9fa, #dbeafe)",
  },
  card: {
    backgroundColor: "#ffffff",
    padding: "50px",
    borderRadius: "20px",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
    maxWidth: "500px",
  },
  heading: {
    fontSize: "2.5rem",
    color: "#1d4ed8",
    marginBottom: "20px",
  },
  subtext: {
    fontSize: "1.2rem",
    marginBottom: "30px",
    color: "#555",
  },
  button: {
    padding: "15px 30px",
    fontSize: "1.1rem",
    color: "#fff",
    backgroundColor: "#2563eb",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "background 0.3s",
  },
};


