
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  var navigate = useNavigate();
  var [email, setEmail] = useState("");
  var [password, setPassword] = useState("");

  async function handleLogin() {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      var result = await fetch("https://6889b7e24c55d5c739533b21.mockapi.io/users");
      var response = await result.json();

      var user = response.find(
        (item) => item.email === email && item.password === password
      );

      if (user) {
        alert("Login successful");
        navigate("/home");
      } else {
        alert("Invalid email or password");
        setEmail("");
        setPassword("");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Network error, please try again later");
    }
  }

  return (
    <>
      {/* 🌈 Inline CSS directly inside the component */}
      <style>{`
        body {
          margin: 0;
          font-family: "Poppins", sans-serif;
          background: linear-gradient(135deg, #79c8ce, #8fff8f);
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .login-container {
          background: rgba(255, 255, 255, 0.25);
          backdrop-filter: blur(15px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 20px;
          padding: 40px 50px;
          width: 350px;
          text-align: center;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.25);
          animation: fadeIn 0.6s ease-in-out;
          transition: all 0.3s ease;
        }

        .login-container:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 35px rgba(0, 0, 0, 0.3);
        }

        .login-container h1 {
          margin-bottom: 25px;
          color: #ffffff;
          font-size: 30px;
          font-weight: 700;
          text-shadow: 0 0 10px rgba(255, 255, 255, 0.4);
        }

        .login-container input {
          width: 100%;
          padding: 12px;
          margin-bottom: 18px;
          border: none;
          border-radius: 12px;
          font-size: 16px;
          background: rgba(255, 255, 255, 0.9);
          color: #333;
          box-shadow: 0 3px 10px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
        }

        .login-container input:focus {
          outline: none;
          box-shadow: 0 0 10px rgba(30, 144, 255, 0.6);
          border: 1px solid #1e90ff;
        }

        .login-container button {
          width: 100%;
          padding: 12px;
          background: linear-gradient(135deg, #1e90ff, #22c55e);
          border: none;
          border-radius: 12px;
          font-size: 16px;
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 5px 15px rgba(0, 128, 255, 0.3);
        }

        .login-container button:hover {
          background: linear-gradient(135deg, #22c55e, #1e90ff);
          transform: scale(1.05);
          box-shadow: 0 8px 25px rgba(0, 128, 255, 0.5);
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      {/* 🌸 Beautiful Login Form */}
      <div className="login-container">
        <h1>Login</h1>

        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          type="password"
        />

        <button onClick={handleLogin}>Login</button>
      </div>
    </>
  );
}

export default Login;
