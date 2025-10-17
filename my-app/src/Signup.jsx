
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  var nav = useNavigate();
  var [name, setName] = useState("");
  var [email, setEmail] = useState("");
  var [password, setPassword] = useState("");
  var [loading, setLoading] = useState(false);

  async function signup() {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    var formdata = { name, email, password };
    setLoading(true);

    try {
      var result = await fetch(
        "https://6889b7e24c55d5c739533b21.mockapi.io/users",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formdata),
        }
      );

      var data = await result.json();
      console.log("API response:", data);

      if (result.ok) {
        alert("Account created successfully 🎉");
        nav("/login");
      } else {
        alert("Failed to create account: " + (data.message || result.status));
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Network error, please try again later");
    } finally {
      setLoading(false);
      setName("");
      setEmail("");
      setPassword("");
    }
  }

  return (
    <>
      {/* 🌈 Inline CSS directly inside the component */}
      <style>{`
        body {
          margin: 0;
          font-family: "Poppins", sans-serif;
          background: linear-gradient(135deg, #8fff8f, #79c8ce);
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .signup-container {
          background: rgba(255, 255, 255, 0.25);
          backdrop-filter: blur(15px);
          border: 1px solid rgba(172, 0, 129, 0.3);
          border-radius: 20px;
          padding: 40px 50px;
          width: 380px;
          text-align: center;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.25);
          animation: fadeIn 0.7s ease-in-out;
          transition: all 0.3s ease;
        }

        .signup-container:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 35px rgba(0, 0, 0, 0.3);
        }

        .signup-container h1 {
          margin-bottom: 25px;
          color: #bed513ff;
          font-size: 30px;
          font-weight: 700;
          text-shadow: 0 0 10px rgba(255, 255, 255, 0.4);
        }

        .signup-container label {
          display: block;
          color: #ce2626ff;
          text-align: left;
          margin-top: 10px;
          font-size: 15px;
          font-weight: 500;
        }

        .signup-container input {
          width: 100%;
          padding: 12px;
          margin-top: 6px;
          margin-bottom: 18px;
          border: none;
          border-radius: 12px;
          font-size: 16px;
          background: rgba(255, 255, 255, 0.9);
          color: #333;
          box-shadow: 0 3px 10px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
        }

        .signup-container input:focus {
          outline: none;
          box-shadow: 0 0 10px rgba(30, 144, 255, 0.6);
          border: 1px solid #15e51cff;
        }

        .signup-container button {
          width: 100%;
          padding: 12px;
          background: linear-gradient(135deg, #a1412cff, #22c55e);
          border: none;
          border-radius: 12px;
          font-size: 16px;
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 5px 15px rgba(0, 128, 255, 0.3);
        }

        .signup-container button:hover {
          background: linear-gradient(135deg, #22c55e, #1e90ff);
          transform: scale(1.05);
          box-shadow: 0 8px 25px rgba(244, 89, 140, 0.5);
        }

        .signup-container p {
          color: #3bdaf7ff;
          margin-top: 15px;
          font-size: 14px;
        }

        .signup-container a {
          color: #2ac62aff;
          text-decoration: none;
          font-weight: 600;
        }

        .signup-container a:hover {
          text-decoration: underline;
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

      {/* ✨ Beautiful Signup Form */}
      <div className="signup-container">
        <h1>Create Account</h1>

        <label>Username</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name"
          type="text"
        />

        <label>Email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email"
          type="email"
        />

        <label>Password</label>
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password"
          type="password"
        />

        <button onClick={signup} disabled={loading}>
          {loading ? "Creating..." : "Create Account"}
        </button>

        <p>
          Already have an account?{" "}
          <a href="/login">Login here</a>
        </p>
      </div>
    </>
  );
}

export default Signup;
