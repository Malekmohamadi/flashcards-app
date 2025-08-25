import React, { useState } from "react";
import api from "./api";
import { useNavigate } from "react-router-dom";
import { getToken } from "../utils/auth";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/login/", { username, password });
      localStorage.setItem("token", res.data.access);
      navigate("/flashcards");
    } catch (err) {
      setError("Invalid credentials");
    }
  };

  // اگر توکن هست، مستقیم می‌ره فلش کارت‌ها
  if (getToken()) {
    navigate("/flashcards");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 flex flex-col gap-2 max-w-sm mx-auto mt-10"
    >
      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="border p-2 rounded"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="border p-2 rounded"
      />
      <button type="submit" className="bg-green-500 text-white p-2 rounded">
        Login
      </button>
      {error && <p className="text-red-500">{error}</p>}
    </form>
  );
}

export default Login;
