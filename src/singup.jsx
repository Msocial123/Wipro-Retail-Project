import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Signup() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullname: "murali mohan",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = async () => {

    await API.post("/signup", form);

    alert("Signup Successful");

    navigate("/");
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">

      <div className="bg-white p-10 rounded-lg shadow-lg w-96">

        <h1 className="text-3xl font-bold mb-5 text-center">
          Signup
        </h1>

        <input
          type="text"
          name="fullname"
          placeholder="Full Name"
          className="border p-3 w-full mb-3"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="border p-3 w-full mb-3"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="border p-3 w-full mb-3"
          onChange={handleChange}
        />

        <button
          onClick={handleSignup}
          className="bg-green-500 text-white p-3 w-full rounded"
        >
          Signup
        </button>

      </div>
    </div>
  );
}

export default Signup;