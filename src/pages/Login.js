import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "./css/signup.css";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    aadharCardNumber: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // validation
    if (!/^\d{12}$/.test(form.aadharCardNumber)) {
      alert("Enter valid 12-digit Aadhar");
      return;
    }

    try {
      const res = await API.post("/users/login", form);

      localStorage.setItem("token", res.data.token);

      alert("Login successful ✅");

      // ✅ correct role check
      if (res.data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }

    } catch (err) {
      alert(
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        err?.message ||
        "Login failed ❌"
      );
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">

        <div className="signup-left">
          <div className="overlay">
            <h1>🗳️ Voting App</h1>
            <p>Login to cast your vote</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="signup-form">
          <h2>Login</h2>

          <input
            name="aadharCardNumber"
            placeholder="Aadhar Number"
            value={form.aadharCardNumber}
            onChange={handleChange}
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button type="submit">Login</button>

          <p>
            Don't have an account?
            <span onClick={() => navigate("/signup")}>
              {" "}Signup
            </span>
          </p>
        </form>

      </div>
    </div>
  );
};

export default Login;
