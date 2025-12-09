import React, { useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  const handleClick = () => {
    setMessage("Hello Prameela! 🚀 Your React app is working!");
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>My Sample React App</h1>

      <p style={styles.subtitle}>
        This is a simple React component to help you practice Docker.
      </p>

      <button style={styles.button} onClick={handleClick}>
        Click Me
      </button>

      {message && <p style={styles.message}>{message}</p>}
    </div>
  );
}

const styles = {
  container: {
    margin: "50px",
    fontFamily: "Arial",
  },
  title: {
    fontSize: "32px",
    fontWeight: "bold",
  },
  subtitle: {
    marginBottom: "20px",
    color: "#555",
  },
  button: {
    padding: "10px 20px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#0078ff",
    color: "white",
    fontSize: "16px",
  },
  message: {
    marginTop: "20px",
    fontWeight: "bold",
    color: "green",
  },
};

export default App;
