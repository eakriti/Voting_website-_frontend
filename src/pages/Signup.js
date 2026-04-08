import React, { useState } from "react";
import API from "../services/api";
import "./css/signup.css";

const Signup = () => {
  const [form, setForm] = useState({
    name: "",
    age: "",
    email: "",
    password: "",
    address: "",
    aadharCardNumber: "",
    phoneNumber: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/users/signup", form);

      alert("Signup successful ✅");

      if (res?.data?.token) {
        localStorage.setItem("token", res.data.token);
      }

      window.location.href = "/login";

    } catch (err) {
      console.log(err);

      alert(
        err?.response?.data?.error ||
        err?.response?.data?.message ||
        err?.message ||
        "Signup failed ❌"
      );
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="signup-container">
      <div className="signup-card">

        <div className="signup-left">
          <div className="overlay">
            <h1>🗳️ Voting App</h1>
            <p>Create your account & vote wisely</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="signup-form">
          <h2>Create Account</h2>

          <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
          <input name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange} required />
          <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} />
          <input name="address" placeholder="Address" value={form.address} onChange={handleChange} required />

          <input name="aadharCardNumber" placeholder="Aadhar Number" value={form.aadharCardNumber} onChange={handleChange} required />

          <input name="phoneNumber" placeholder="Phone Number" value={form.phoneNumber} onChange={handleChange} required />
          <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />

          <button type="submit">Signup</button>

          <p>
            Already have an account?
            <span onClick={() => window.location.href = "/login"}> Login</span>
          </p>
        </form>

      </div>
    </div>
  );
};

export default Signup;
